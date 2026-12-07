import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useAppDispatch } from '../app/hooks';
import { store } from '../app/store';
import {
  hydrateLibraryState,
  resetLocalLibraryState,
} from '../features/library/librarySlice';
import {
  hydratePscPrepState,
  mergeRemoteSimulationRuns,
  resetLocalPscState,
} from '../features/psc/pscSlice';
import {
  hydrateQuizPreferences,
  mergeRemoteQuizAttempts,
  resetLocalQuizHistory,
} from '../features/quiz/quizSlice';
import type {
  AuthContextValue,
  QuizAttemptRecord,
} from '../types';
import {
  applyItemSyncAck,
  hydrateUserCloudReactions,
  resetCloudReactionSyncState,
  resetLocalUserReactions,
  setCloudItemStats,
  setCloudReactionSyncActive,
} from '../features/reactions/reactionsSlice';
import { resolveReactionItemType } from '../features/reactions/reactionUtils';
import { hydrateSettings } from '../features/settings/settingsSlice';
import {
  hydrateBookmarks,
  hydrateExamChecklist,
  hydrateFlashcards,
  hydrateWrittenEvaluations,
  resetLocalWorkspaceState,
} from '../features/workspace/workspaceSlice';
import {
  hydrateWrittenState,
  resetLocalWrittenState,
} from '../features/written/writtenSlice';
import {
  auth,
  loginWithEmailSession,
  refreshSessionFromBackend,
  registerWithEmailSession,
  type AppUser,
} from '../lib/authSession';
import { backendRequest } from '../app/api/backendClient';
import { AuthModal } from '../components/auth/AuthModal';
import { pscApi } from '../app/api/pscApi';
import { useGoogleAdsConversion } from '../hooks/useGoogleAdsConversion';
import { trackAnalyticsEvent } from '../services/analyticsService';
import {
  clearEnsuredProfileCache,
  clearLeaderboardVisibilityCache,
  createContactInquiryInFirestore,
  createQuizAttemptInFirestore,
  createSimulationRunInFirestore,
  createWrittenEvaluationInFirestore,
  fetchUserContactInquiries,
  fetchUserQuizAttempts,
  fetchUserSimulationRuns,
  fetchUserWorkspaceBundle,
  fetchUserWrittenEvaluations,
  fetchUserWrittenProgress,
  subscribeToCloudItemStats,
  subscribeToCloudMaterialOverrides,
  subscribeToCloudQuizOverrides,
  subscribeToCloudWrittenOverrides,
  updateUserTargetCadreInFirestore,
  upsertFlaggedQuestionInFirestore,
  upsertLeaderboardEntryInFirestore,
  upsertWorkspaceBookmarksInFirestore,
  upsertWorkspaceFlashcardsInFirestore,
  upsertWorkspaceLibraryInFirestore,
  upsertWorkspacePreferencesInFirestore,
  upsertWorkspaceSyllabusInFirestore,
  upsertWrittenProgressInFirestore,
} from '../services/cloudSyncService';
import { buildLeaderboardStatsPayload } from '../utils/leaderboardHelpers';
import { materialStorageService } from '../services/materialStorageService';
import { questionStorageService } from '../services/questionStorageService';
import { storageService } from '../services/storageService';
import { toast } from '../services/toastService';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  formatUserFriendlyError,
  isFirestoreOfflineError,
} from '../utils/errorHelpers';

export const DASHBOARD_ADMIN_EMAIL = SITE_CONFIG.supportEmail;

export function isDashboardAdminUser(
  user: AppUser | null | undefined
): boolean {
  if (!user || !user.emailVerified || !user.email) {
    return false;
  }
  return (
    user.role === 'admin' ||
    user.email.trim().toLowerCase() === DASHBOARD_ADMIN_EMAIL
  );
}

const AuthContext = createContext<AuthContextValue | null>(null);

export class AccountBlockedError extends Error {
  status: 'banned' | 'disabled';
  reason: string;

  constructor(status: 'banned' | 'disabled', reason: string) {
    const label = status === 'banned' ? 'banned' : 'temporarily disabled';
    const detail = reason.trim()
      ? ` Reason: ${reason.trim()}`
      : ' Please contact the portal administrator.';
    super(`Your account has been ${label}.${detail}`);
    this.name = 'AccountBlockedError';
    this.status = status;
    this.reason = reason;
  }
}

export async function ensureUserProfileDoc(_user: AppUser): Promise<void> {
  await backendRequest('/users/bootstrap', { method: 'POST' });
}

export async function saveQuizAttemptToFirestore(
  user: AppUser,
  attempt: QuizAttemptRecord
): Promise<void> {
  await createQuizAttemptInFirestore(user.uid, attempt);
}

function mapBackendAuthError(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Unable to complete authentication right now. Please try again.';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const [user, setUser] = useState<AppUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const syncedUidRef = useRef<string | null>(null);
  const syncingUidRef = useRef<string | null>(null);
  const hadAuthenticatedSessionRef = useRef(false);
  const needsPublicCloudReloadRef = useRef(false);
  const { trackSignupConversion } = useGoogleAdsConversion();

  const loadPublicCloudData = useCallback(
    async (isCancelled?: () => boolean) => {
      const [statsRes, quizRes, writtenRes, materialsRes] =
        await Promise.allSettled([
          store
            .dispatch(
              pscApi.endpoints.getCloudItemStats.initiate(undefined, {
                forceRefetch: true,
                subscribe: false,
              })
            )
            .unwrap(),
          store
            .dispatch(
              pscApi.endpoints.getCloudQuizBank.initiate(undefined, {
                forceRefetch: true,
                subscribe: false,
              })
            )
            .unwrap(),
          store
            .dispatch(
              pscApi.endpoints.getCloudWrittenBank.initiate(undefined, {
                forceRefetch: true,
                subscribe: false,
              })
            )
            .unwrap(),
          store
            .dispatch(
              pscApi.endpoints.getCloudMaterials.initiate(undefined, {
                forceRefetch: true,
                subscribe: false,
              })
            )
            .unwrap(),
        ]);
      if (isCancelled?.()) return;

      let hadOfflineFailure = false;

      if (statsRes.status === 'fulfilled') {
        dispatch(setCloudItemStats(statsRes.value));
      } else if (isFirestoreOfflineError(statsRes.reason)) {
        hadOfflineFailure = true;
        console.warn('Deferred community item stats load while offline.');
      } else {
        console.error('Failed to load community item stats:', statsRes.reason);
        toast.error(
          formatUserFriendlyError(
            statsRes.reason,
            'Could not load community view and rating counts.'
          ),
          { id: 'cloud-stats-load-err' }
        );
      }

      if (quizRes.status === 'fulfilled') {
        questionStorageService.applyCloudQuizOverrides(quizRes.value);
      } else if (isFirestoreOfflineError(quizRes.reason)) {
        hadOfflineFailure = true;
        console.warn('Deferred cloud MCQ bank load while offline.');
      } else {
        console.error('Failed to load cloud MCQ bank overrides:', quizRes.reason);
        toast.error(
          formatUserFriendlyError(
            quizRes.reason,
            'Could not load updated MCQ question bank from cloud. Using cached questions.'
          ),
          { id: 'cloud-quiz-load-err' }
        );
      }

      if (writtenRes.status === 'fulfilled') {
        questionStorageService.applyCloudWrittenOverrides(writtenRes.value);
      } else if (isFirestoreOfflineError(writtenRes.reason)) {
        hadOfflineFailure = true;
        console.warn('Deferred cloud written bank load while offline.');
      } else {
        console.error('Failed to load cloud written bank overrides:', writtenRes.reason);
        toast.error(
          formatUserFriendlyError(
            writtenRes.reason,
            'Could not load updated written question bank from cloud. Using cached questions.'
          ),
          { id: 'cloud-written-load-err' }
        );
      }

      if (materialsRes.status === 'fulfilled') {
        materialStorageService.applyCloudMaterialOverrides(materialsRes.value);
      } else if (isFirestoreOfflineError(materialsRes.reason)) {
        hadOfflineFailure = true;
        console.warn('Deferred cloud reading materials load while offline.');
      } else {
        console.error(
          'Failed to load cloud reading materials overrides:',
          materialsRes.reason
        );
        toast.error(
          formatUserFriendlyError(
            materialsRes.reason,
            'Could not load updated reading materials catalog from cloud. Using cached catalog.'
          ),
          { id: 'cloud-materials-load-err' }
        );
      }

      needsPublicCloudReloadRef.current = hadOfflineFailure;
      if (hadOfflineFailure) {
        toast.warning(
          'Cloud database is currently offline. Using locally cached data until reconnected.',
          { id: 'firebase-offline', title: 'Offline Mode' }
        );
      }
    },
    [dispatch]
  );

  // Load public non-PII community itemStats and question banks independently on mount
  useEffect(() => {
    let cancelled = false;
    void loadPublicCloudData(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadPublicCloudData]);

  // Real-time public community itemStats listener for all visitors
  useEffect(() => {
    if (!isAuthReady) return;
    const unsubscribeStats = subscribeToCloudItemStats(
      (stats) => {
        dispatch(setCloudItemStats(stats));
      },
      (err) => {
        if (isFirestoreOfflineError(err)) {
          console.warn('Community stats live sync paused while offline.');
          return;
        }
        console.error('Community stats live sync error:', err);
        toast.error(
          formatUserFriendlyError(
            err,
            'Live community ratings sync was interrupted.'
          ),
          { id: 'cloud-stats-sub-err' }
        );
      }
    );
    return () => {
      unsubscribeStats();
    };
  }, [isAuthReady, dispatch]);

  // Real-time question banks and reading materials listeners when user is authenticated
  useEffect(() => {
    if (!isAuthReady || !user) return;
    const handleLiveSyncError = (
      label: string,
      err: unknown,
      toastId: string,
      fallbackMsg: string
    ) => {
      if (isFirestoreOfflineError(err)) {
        console.warn(`${label} paused while offline.`);
        toast.warning(
          'Cloud connection interrupted. Changes are saved locally and will sync when back online.',
          { id: 'firebase-offline', title: 'Offline Mode' }
        );
        return;
      }
      console.error(`${label}:`, err);
      toast.error(formatUserFriendlyError(err, fallbackMsg), { id: toastId });
    };

    const unsubscribeQuizBank = subscribeToCloudQuizOverrides(
      (overrides) => {
        questionStorageService.applyCloudQuizOverrides(overrides);
      },
      (err) => {
        handleLiveSyncError(
          'Quiz bank live sync error',
          err,
          'cloud-quiz-sub-err',
          'Live MCQ question bank sync was interrupted.'
        );
      }
    );
    const unsubscribeWrittenBank = subscribeToCloudWrittenOverrides(
      (overrides) => {
        questionStorageService.applyCloudWrittenOverrides(overrides);
      },
      (err) => {
        handleLiveSyncError(
          'Written bank live sync error',
          err,
          'cloud-written-sub-err',
          'Live written question bank sync was interrupted.'
        );
      }
    );
    const unsubscribeMaterials = subscribeToCloudMaterialOverrides(
      (overrides) => {
        materialStorageService.applyCloudMaterialOverrides(overrides);
      },
      (err) => {
        handleLiveSyncError(
          'Reading materials live sync error',
          err,
          'cloud-materials-sub-err',
          'Live reading materials catalog sync was interrupted.'
        );
      }
    );
    return () => {
      unsubscribeQuizBank();
      unsubscribeWrittenBank();
      unsubscribeMaterials();
    };
  }, [isAuthReady, user, dispatch]);

  const resetAllLocalAccountData = useCallback(
    (uidToClear?: string) => {
      syncedUidRef.current = null;
      if (uidToClear) {
        clearEnsuredProfileCache(uidToClear);
        clearLeaderboardVisibilityCache(uidToClear);
      } else {
        clearEnsuredProfileCache();
        clearLeaderboardVisibilityCache();
      }
      storageService.clearLastCloudUid();
      storageService.clearLocalFlaggedQuestionsOnly();
      storageService.clearContactInquiries();
      dispatch(resetLocalUserReactions());
      dispatch(resetLocalQuizHistory());
      dispatch(resetLocalWrittenState());
      dispatch(resetLocalPscState());
      dispatch(resetLocalLibraryState());
      dispatch(resetLocalWorkspaceState());
    },
    [dispatch]
  );

  // Periodically verify session & active account status against backend
  useEffect(() => {
    if (!isAuthReady || !user) return;
    const timer = setInterval(() => {
      void refreshSessionFromBackend().then((refreshed) => {
        if (!refreshed) {
          resetAllLocalAccountData(user.uid);
        }
      });
    }, 60_000);
    return () => clearInterval(timer);
  }, [isAuthReady, user, resetAllLocalAccountData]);

  const syncAuthenticatedUser = useCallback(
    async (firebaseUser: AppUser) => {
      if (!firebaseUser.emailVerified) {
        syncedUidRef.current = firebaseUser.uid;
        return;
      }
      if (
        syncedUidRef.current === firebaseUser.uid ||
        syncingUidRef.current === firebaseUser.uid
      ) {
        return;
      }

      syncingUidRef.current = firebaseUser.uid;
      try {
        await ensureUserProfileDoc(firebaseUser);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;

        const previousCloudUid = storageService.getLastCloudUid();
        if (previousCloudUid && previousCloudUid !== firebaseUser.uid) {
          resetAllLocalAccountData(previousCloudUid);
        }
        storageService.setLastCloudUid(firebaseUser.uid);
        dispatch(setCloudReactionSyncActive(true));

        // 1. Sync Quiz & OMR Attempts
        const remoteAttempts = await fetchUserQuizAttempts(firebaseUser.uid);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const localAttemptsSnapshot = store.getState().quiz.attempts;
        const remoteAttemptIds = new Set(remoteAttempts.map((a) => a.id));
        const missingLocalAttempts = localAttemptsSnapshot.filter(
          (a) => !remoteAttemptIds.has(a.id)
        );
        if (remoteAttempts.length > 0) {
          dispatch(mergeRemoteQuizAttempts(remoteAttempts));
        }
        for (const localAttempt of missingLocalAttempts) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await saveQuizAttemptToFirestore(firebaseUser, localAttempt);
        }

        // 2. Sync Flagged Questions & Revision Notes (two-way merge)
        const cloudFlags = await store
          .dispatch(
            pscApi.endpoints.getUserFlaggedQuestions.initiate(
              firebaseUser.uid,
              { forceRefetch: true, subscribe: false }
            )
          )
          .unwrap();
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const { toPushToCloud } =
          storageService.mergeCloudFlaggedQuestions(cloudFlags);
        for (const flagRecord of toPushToCloud) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await upsertFlaggedQuestionInFirestore(firebaseUser.uid, flagRecord);
        }

        // 3. Sync User Reactions & Views (two-way merge + community stats sync)
        const cloudReactions = await store
          .dispatch(
            pscApi.endpoints.getUserCloudReactions.initiate(firebaseUser.uid, {
              forceRefetch: true,
              subscribe: false,
            })
          )
          .unwrap();
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        dispatch(hydrateUserCloudReactions(cloudReactions));

        // Push any offline/guest reactions or views not yet reflected in Firestore
        const localReactionsState = store.getState().reactions;
        const candidateIds = new Set<string>([
          ...Object.keys(localReactionsState.userReactions),
          ...Object.keys(localReactionsState.itemViews),
        ]);

        let pushedAny = false;
        for (const itemId of candidateIds) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;

          const localReaction =
            localReactionsState.userReactions[itemId] ?? 'none';
          const cloudReaction = cloudReactions.userReactions[itemId] ?? 'none';
          const localViews = localReactionsState.itemViews[itemId] ?? 0;
          const cloudViews = cloudReactions.itemViews[itemId] ?? 0;
          const finalViews = Math.max(localViews, cloudViews);

          if (localReaction !== cloudReaction || localViews > cloudViews) {
            const itemType = resolveReactionItemType(
              itemId,
              localReactionsState.itemTypes[itemId]
            );
            const ack = await store
              .dispatch(
                pscApi.endpoints.syncReactionAndStats.initiate({
                  userId: firebaseUser.uid,
                  itemId,
                  itemType,
                  targetReaction: localReaction,
                  targetUserViews: finalViews,
                })
              )
              .unwrap();
            if (auth.currentUser?.uid === firebaseUser.uid) {
              dispatch(applyItemSyncAck(ack));
            }
            pushedAny = true;
          }
        }

        if (pushedAny && auth.currentUser?.uid === firebaseUser.uid) {
          const refreshedStats = await store
            .dispatch(
              pscApi.endpoints.getCloudItemStats.initiate(undefined, {
                forceRefetch: true,
                subscribe: false,
              })
            )
            .unwrap();
          if (auth.currentUser?.uid === firebaseUser.uid) {
            dispatch(setCloudItemStats(refreshedStats));
          }
        }

        // 4. Sync Study Workspaces (Preferences, Syllabus/Checklist, Bookmarks, Flashcards, Library)
        const wsBundle = await fetchUserWorkspaceBundle(firebaseUser.uid);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;

        const curState = store.getState();

        // 4a. Preferences
        if (wsBundle.preferences) {
          dispatch(
            hydrateSettings({
              theme: wsBundle.preferences.theme,
              defaultReadingMode: wsBundle.preferences.defaultReadingMode,
              defaultSoundEnabled: wsBundle.preferences.defaultSoundEnabled,
            })
          );
          dispatch(
            hydrateQuizPreferences(wsBundle.preferences.preferredQuizMode)
          );
          dispatch(
            hydrateWrittenState({
              preferredLanguage: wsBundle.preferences.preferredWrittenLanguage,
            })
          );
          dispatch(
            hydratePscPrepState({
              targetCadreId: wsBundle.preferences.targetCadreId,
            })
          );
        } else {
          await upsertWorkspacePreferencesInFirestore(firebaseUser.uid, {
            theme: curState.settings.theme,
            defaultReadingMode: curState.settings.defaultReadingMode,
            defaultSoundEnabled: curState.settings.defaultSoundEnabled,
            preferredQuizMode: curState.quiz.preferredMode,
            preferredWrittenLanguage: curState.written.preferredLanguage,
            targetCadreId: curState.psc.targetCadreId,
          });
          await updateUserTargetCadreInFirestore(
            firebaseUser.uid,
            curState.psc.targetCadreId
          );
        }

        // 4b. Syllabus Mastery & Exam Hall Checklist
        const cloudUnits = wsBundle.syllabus?.completedUnitIds ?? [];
        const cloudTopics = wsBundle.syllabus?.completedTopicIds ?? [];
        const cloudUnitBookmarks = wsBundle.syllabus?.bookmarkedUnitIds ?? [];
        const cloudChecklist = wsBundle.syllabus?.examChecklist ?? {};

        const mergedUnits = Array.from(
          new Set([...cloudUnits, ...curState.psc.completedUnitIds])
        );
        const mergedTopics = Array.from(
          new Set([...cloudTopics, ...curState.psc.completedTopicIds])
        );
        const mergedUnitBookmarks = Array.from(
          new Set([...cloudUnitBookmarks, ...curState.psc.bookmarkedUnitIds])
        );
        const mergedChecklist: Record<string, boolean> = { ...cloudChecklist };
        for (const [k, v] of Object.entries(curState.workspace.examChecklist)) {
          if (v) mergedChecklist[k] = true;
        }

        dispatch(
          hydratePscPrepState({
            completedUnitIds: mergedUnits,
            completedTopicIds: mergedTopics,
            bookmarkedUnitIds: mergedUnitBookmarks,
          })
        );
        dispatch(hydrateExamChecklist(mergedChecklist));

        const syllabusNeedsPush =
          !wsBundle.syllabus ||
          mergedUnits.length > cloudUnits.length ||
          mergedTopics.length > cloudTopics.length ||
          mergedUnitBookmarks.length > cloudUnitBookmarks.length ||
          Object.keys(mergedChecklist).length > Object.keys(cloudChecklist).length;

        if (syllabusNeedsPush) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await upsertWorkspaceSyllabusInFirestore(firebaseUser.uid, {
            completedUnitIds: mergedUnits,
            completedTopicIds: mergedTopics,
            bookmarkedUnitIds: mergedUnitBookmarks,
            examChecklist: mergedChecklist,
          });
        }

        // 4c. PYQ & Current Affairs Bookmarks
        const cloudPyqIds = wsBundle.bookmarks?.pyqIds ?? [];
        const cloudAffairIds = wsBundle.bookmarks?.affairIds ?? [];
        const localPyqIds = Object.entries(curState.workspace.pyqBookmarks)
          .filter(([, v]) => Boolean(v))
          .map(([k]) => k);
        const localAffairIds = Object.entries(
          curState.workspace.affairBookmarks
        )
          .filter(([, v]) => Boolean(v))
          .map(([k]) => k);

        const mergedPyqIds = Array.from(
          new Set([...cloudPyqIds, ...localPyqIds])
        );
        const mergedAffairIds = Array.from(
          new Set([...cloudAffairIds, ...localAffairIds])
        );

        dispatch(
          hydrateBookmarks({
            pyqBookmarks: Object.fromEntries(mergedPyqIds.map((id) => [id, true])),
            affairBookmarks: Object.fromEntries(
              mergedAffairIds.map((id) => [id, true])
            ),
          })
        );

        if (
          !wsBundle.bookmarks ||
          mergedPyqIds.length > cloudPyqIds.length ||
          mergedAffairIds.length > cloudAffairIds.length
        ) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await upsertWorkspaceBookmarksInFirestore(firebaseUser.uid, {
            pyqIds: mergedPyqIds,
            affairIds: mergedAffairIds,
          });
        }

        // 4d. Leitner Flashcard Progress
        const cloudFlashcards = wsBundle.flashcards ?? {};
        const localFlashcards = curState.workspace.flashcardProgress;
        const mergedFlashcards = { ...cloudFlashcards };
        let flashcardsNeedPush = !wsBundle.flashcards;

        for (const [cardId, localFc] of Object.entries(localFlashcards)) {
          const cloudFc = cloudFlashcards[cardId];
          if (
            !cloudFc ||
            localFc.timesReviewed > cloudFc.timesReviewed ||
            (localFc.timesReviewed === cloudFc.timesReviewed &&
              localFc.lastReviewedAt > cloudFc.lastReviewedAt)
          ) {
            mergedFlashcards[cardId] = localFc;
            flashcardsNeedPush = true;
          }
        }
        dispatch(hydrateFlashcards(mergedFlashcards));
        if (flashcardsNeedPush) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await upsertWorkspaceFlashcardsInFirestore(
            firebaseUser.uid,
            mergedFlashcards
          );
        }

        // 4e. Reader Library (Recent Books, Reading Progress, Reading Stats)
        const cloudLib = wsBundle.library;
        const mergedBooksMap = new Map(
          (cloudLib?.recentBooks ?? []).map((b) => [b.id, b])
        );
        let libraryNeedsPush = !cloudLib;
        for (const localBook of curState.library.recentBooks) {
          const existing = mergedBooksMap.get(localBook.id);
          if (
            !existing ||
            new Date(localBook.lastOpenedAt).getTime() >
              new Date(existing.lastOpenedAt).getTime()
          ) {
            mergedBooksMap.set(localBook.id, localBook);
            libraryNeedsPush = true;
          }
        }
        const mergedRecentBooks = Array.from(mergedBooksMap.values())
          .sort(
            (a, b) =>
              new Date(b.lastOpenedAt).getTime() -
              new Date(a.lastOpenedAt).getTime()
          )
          .slice(0, 12);

        const mergedReadingProgress = {
          ...(cloudLib?.readingProgress ?? {}),
        };
        for (const [bookId, localProg] of Object.entries(
          curState.library.readingProgress
        )) {
          const cloudProg = mergedReadingProgress[bookId];
          if (
            !cloudProg ||
            new Date(localProg.updatedAt).getTime() >
              new Date(cloudProg.updatedAt).getTime()
          ) {
            mergedReadingProgress[bookId] = localProg;
            libraryNeedsPush = true;
          }
        }

        const mergedReadingStats = {
          ...(cloudLib?.readingStats ?? {}),
        };
        for (const [bookId, localStat] of Object.entries(
          curState.library.readingStats
        )) {
          const cloudStat = mergedReadingStats[bookId];
          if (
            !cloudStat ||
            localStat.totalReadingSeconds > cloudStat.totalReadingSeconds
          ) {
            mergedReadingStats[bookId] = localStat;
            libraryNeedsPush = true;
          }
        }

        dispatch(
          hydrateLibraryState({
            recentBooks: mergedRecentBooks,
            readingProgress: mergedReadingProgress,
            readingStats: mergedReadingStats,
          })
        );
        if (libraryNeedsPush) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await upsertWorkspaceLibraryInFirestore(firebaseUser.uid, {
            recentBooks: mergedRecentBooks,
            readingProgress: mergedReadingProgress,
            readingStats: mergedReadingStats,
          });
        }

        // 5. Sync Written Study Drafts & Rubric Progress
        const cloudWrittenProg = await fetchUserWrittenProgress(firebaseUser.uid);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const mergedWrittenProg = { ...cloudWrittenProg };
        const writtenProgToPush = [];

        for (const [qId, localRec] of Object.entries(curState.written.records)) {
          const cloudRec = cloudWrittenProg[qId];
          if (
            !cloudRec ||
            new Date(localRec.updatedAt).getTime() >
              new Date(cloudRec.updatedAt).getTime()
          ) {
            mergedWrittenProg[qId] = localRec;
            writtenProgToPush.push(localRec);
          }
        }
        dispatch(hydrateWrittenState({ records: mergedWrittenProg }));
        for (const rec of writtenProgToPush) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await upsertWrittenProgressInFirestore(firebaseUser.uid, rec);
        }

        // 6. Sync Written Answer Evaluator Scorecards
        const cloudEvals = await fetchUserWrittenEvaluations(firebaseUser.uid);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const cloudEvalIds = new Set(cloudEvals.map((e) => e.id));
        const localOnlyEvals = curState.workspace.writtenEvaluations.filter(
          (e) => !cloudEvalIds.has(e.id)
        );
        const mergedEvals = [...localOnlyEvals, ...cloudEvals]
          .sort((a, b) =>
            (b.evaluatedAt || '').localeCompare(a.evaluatedAt || '')
          )
          .slice(0, 30);
        dispatch(hydrateWrittenEvaluations(mergedEvals));
        for (const ev of localOnlyEvals) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await createWrittenEvaluationInFirestore(firebaseUser.uid, ev);
        }

        // 7. Sync Exam Hall Simulation Runs
        const cloudSimRuns = await fetchUserSimulationRuns(firebaseUser.uid);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const cloudSimIds = new Set(cloudSimRuns.map((r) => r.id));
        const localOnlyRuns = curState.psc.simulationHistory.filter(
          (r) => !cloudSimIds.has(r.id)
        );
        if (cloudSimRuns.length > 0) {
          dispatch(mergeRemoteSimulationRuns(cloudSimRuns));
        }
        for (const run of localOnlyRuns) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          await createSimulationRunInFirestore(firebaseUser.uid, run);
        }

        // 8. Sync Contact & Errata Inquiries
        const cloudInquiries = await fetchUserContactInquiries(firebaseUser.uid);
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const cloudInqIds = new Set(cloudInquiries.map((i) => i.id));
        const localQueuedInquiries = storageService
          .loadContactInquiries()
          .filter(
            (i) =>
              !cloudInqIds.has(i.id) &&
              (!i.userId || i.userId === firebaseUser.uid) &&
              i.message.trim().length >= 10
          );

        const pushedInquiries = [];
        for (const inq of localQueuedInquiries) {
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          const savedInq = await createContactInquiryInFirestore(
            firebaseUser.uid,
            inq
          );
          pushedInquiries.push(savedInq);
        }
        const mergedInquiries = [...pushedInquiries, ...cloudInquiries]
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .slice(0, 25);
        storageService.saveContactInquiries(mergedInquiries);
        dispatch(pscApi.util.invalidateTags(['ContactInquiries', 'AdminInquiries']));

        // 9. Sync Public Zero-PII Study Leaderboard Entry
        if (auth.currentUser?.uid !== firebaseUser.uid) return;
        const latestState = store.getState();
        const lbPayload = buildLeaderboardStatsPayload({
          userId: firebaseUser.uid,
          displayName:
            firebaseUser.displayName?.trim() ||
            firebaseUser.email?.split('@')[0] ||
            'PSC Aspirant',
          photoURL: firebaseUser.photoURL || undefined,
          targetCadre: latestState.psc.targetCadreId,
          recentBooks: latestState.library.recentBooks,
          readingProgress: latestState.library.readingProgress,
          readingStats: latestState.library.readingStats,
          writtenRecords: latestState.written.records,
          writtenEvaluations: latestState.workspace.writtenEvaluations,
          quizAttempts: latestState.quiz.attempts,
          simulationHistory: latestState.psc.simulationHistory,
        });
        await upsertLeaderboardEntryInFirestore(firebaseUser.uid, lbPayload);

        if (auth.currentUser?.uid === firebaseUser.uid) {
          syncedUidRef.current = firebaseUser.uid;
        }
      } catch (err) {
        if (err instanceof AccountBlockedError) {
          setAuthError(err.message);
          toast.error(err.message, {
            id: 'auth-account-blocked',
            title:
              err.status === 'banned' ? 'Account Banned' : 'Account Disabled',
            duration: 9000,
          });
          resetAllLocalAccountData(firebaseUser.uid);
          void auth.signOut();
          return;
        }

        syncedUidRef.current = null;

        // If user signed out mid-sync, abort silently without surfacing stale auth errors
        if (
          !auth.currentUser ||
          auth.currentUser.uid !== firebaseUser.uid ||
          !auth.currentUser.emailVerified
        ) {
          return;
        }

        if (isFirestoreOfflineError(err)) {
          console.warn(
            'Authenticated user cloud sync deferred while offline:',
            err instanceof Error ? err.message : err
          );
          toast.warning(
            'Cloud database is currently offline. Local progress is saved and will sync automatically when reconnected.',
            { id: 'firebase-offline', title: 'Offline Mode' }
          );
          return;
        }

        if (
          auth.currentUser?.uid !== firebaseUser.uid ||
          !auth.currentUser?.emailVerified
        ) {
          return;
        }

        console.error('Failed to sync authenticated user data:', err);
        toast.error(
          formatUserFriendlyError(
            err,
            'Could not sync your cloud study progress right now.'
          ),
          { id: 'auth-cloud-sync-err', title: 'Cloud Sync Error' }
        );
      } finally {
        if (syncingUidRef.current === firebaseUser.uid) {
          syncingUidRef.current = null;
        }
      }
    },
    [dispatch, resetAllLocalAccountData]
  );

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setIsAuthReady(true);

      if (!firebaseUser) {
        const previousCloudUid = storageService.getLastCloudUid();
        const wasAuthenticatedSession = hadAuthenticatedSessionRef.current;
        hadAuthenticatedSessionRef.current = false;
        syncedUidRef.current = null;
        syncingUidRef.current = null;
        dispatch(setCloudReactionSyncActive(false));

        if (wasAuthenticatedSession || previousCloudUid) {
          // Reset RTK Query state cleanly instead of invalidateTags so user/admin queries
          // are never refetched with auth.currentUser === null after sign-out.
          dispatch(pscApi.util.resetApiState());
          void loadPublicCloudData();
        }

        if (previousCloudUid) {
          resetAllLocalAccountData();
        } else {
          clearEnsuredProfileCache();
          clearLeaderboardVisibilityCache();
          dispatch(resetCloudReactionSyncState());
          dispatch(resetLocalUserReactions());
        }
        return;
      }

      dispatch(setCloudReactionSyncActive(Boolean(firebaseUser.emailVerified)));
      hadAuthenticatedSessionRef.current = true;
      void syncAuthenticatedUser(firebaseUser);
    });

    return () => unsubscribe();
  }, [dispatch, loadPublicCloudData, resetAllLocalAccountData, syncAuthenticatedUser]);

  // Automatically retry deferred cloud sync once browser connectivity returns
  useEffect(() => {
    const handleOnline = () => {
      if (needsPublicCloudReloadRef.current) {
        void loadPublicCloudData();
      }
      const activeUser = auth.currentUser;
      if (activeUser && syncedUidRef.current !== activeUser.uid) {
        void syncAuthenticatedUser(activeUser);
      }
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [loadPublicCloudData, syncAuthenticatedUser]);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AppUser | null> => {
      setAuthError(null);
      setIsSigningIn(true);
      try {
        const loggedIn = await loginWithEmailSession(email, password);
        setUser(loggedIn);
        trackAnalyticsEvent('login', { method: 'email' });
        toast.success(`Signed in as ${loggedIn.displayName || loggedIn.email}.`, {
          id: 'auth-status',
          title: 'Welcome Back',
        });
        return loggedIn;
      } catch (error) {
        const mapped = mapBackendAuthError(error);
        setAuthError(mapped);
        toast.error(mapped, {
          id: 'auth-err',
          title: 'Sign-In Unsuccessful',
        });
        return null;
      } finally {
        setIsSigningIn(false);
      }
    },
    []
  );

  const registerWithEmail = useCallback(
    async (
      email: string,
      password: string,
      displayName: string
    ): Promise<AppUser | null> => {
      setAuthError(null);
      setIsSigningIn(true);
      try {
        const created = await registerWithEmailSession(email, password, displayName);
        setUser(created);
        trackAnalyticsEvent('sign_up', { method: 'email' });
        trackSignupConversion({ transactionId: created.uid });
        toast.success(`Welcome, ${created.displayName || created.email}!`, {
          id: 'auth-status',
          title: 'Account Created',
        });
        return created;
      } catch (error) {
        const mapped = mapBackendAuthError(error);
        setAuthError(mapped);
        toast.error(mapped, {
          id: 'auth-err',
          title: 'Registration Unsuccessful',
        });
        return null;
      } finally {
        setIsSigningIn(false);
      }
    },
    [trackSignupConversion]
  );

  const signInWithGoogle = useCallback(async (): Promise<AppUser | null> => {
    setAuthError(null);
    setIsAuthModalOpen(true);
    return null;
  }, []);

  const signOutUser = useCallback(async (): Promise<void> => {
    setAuthError(null);
    const activeUid = auth.currentUser?.uid;
    try {
      await auth.signOut();
      resetAllLocalAccountData(activeUid);
      toast.info('Signed out successfully.', { id: 'auth-status' });
    } catch (error) {
      const mapped = mapBackendAuthError(error);
      setAuthError(mapped);
      toast.error(mapped, {
        id: 'auth-err',
        title: 'Sign-Out Failed',
      });
    }
  }, [resetAllLocalAccountData]);

  const isDashboardAdmin = useMemo(() => isDashboardAdminUser(user), [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isDashboardAdmin,
      isAuthReady,
      isSigningIn,
      authError,
      clearAuthError,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      signOutUser,
    }),
    [
      user,
      isDashboardAdmin,
      isAuthReady,
      isSigningIn,
      authError,
      clearAuthError,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      signOutUser,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AuthModal
        isOpen={isAuthModalOpen}
        isSubmitting={isSigningIn}
        error={authError}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={signInWithEmail}
        onRegister={registerWithEmail}
      />
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
