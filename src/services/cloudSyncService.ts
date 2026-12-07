import { backendRequest } from '../app/api/backendClient';
import type {
  CloudItemStatsEntry,
  CloudItemType,
  CloudMaterialOverride,
  CloudQuizQuestionOverride,
  CloudReactionValue,
  CloudUserDirectoryEntry,
  CloudUserStatus,
  CloudUserWorkspaceBundle,
  CloudWrittenQuestionOverride,
  ContactInquiryRecord,
  FlaggedQuestionRecord,
  FlashcardProgress,
  InquiryStatus,
  LeaderboardEntry,
  PscCadreId,
  QuizAttemptRecord,
  QuizQuestion,
  SimulationRunRecord,
  UpdateAdminUserDetailsInput,
  UpsertMaterialPayload,
  WorkspaceBookmarksPayload,
  WorkspaceLibraryPayload,
  WorkspacePreferencesPayload,
  WorkspaceSyllabusPayload,
  WrittenEvaluationRecord,
  WrittenQuestion,
  WrittenQuestionProgress,
} from '../types';

export function sanitizeFirestoreId(raw: string, fallbackPrefix = 'item'): string {
  const cleaned = raw.trim().replace(/[/\\]+/g, '__');
  return cleaned || `${fallbackPrefix}_${Date.now()}`;
}

export function clearEnsuredProfileCache(_userId?: string): void {
  // No-op: backend handles user profile bootstrap idempotently
}

export function clearLeaderboardVisibilityCache(_userId?: string): void {
  // No-op: backend is source of truth
}

function createPollingSubscription<T>(
  fetcher: () => Promise<T>,
  onData: (data: T) => void,
  onError?: (err: unknown) => void,
  intervalMs = 30_000
): () => void {
  let cancelled = false;

  const run = async () => {
    if (cancelled) return;
    try {
      const data = await fetcher();
      if (!cancelled) onData(data);
    } catch (err) {
      if (!cancelled && onError) onError(err);
    }
  };

  void run();
  const timer = setInterval(() => {
    void run();
  }, intervalMs);

  return () => {
    cancelled = true;
    clearInterval(timer);
  };
}

// ============================================================================
// ITEM STATS & REACTIONS
// ============================================================================

export async function fetchAllCloudItemStats(): Promise<
  Record<string, CloudItemStatsEntry>
> {
  return backendRequest<Record<string, CloudItemStatsEntry>>('/stats');
}

export function subscribeToCloudItemStats(
  onData: (stats: Record<string, CloudItemStatsEntry>) => void,
  onError?: (err: unknown) => void
): () => void {
  return createPollingSubscription(fetchAllCloudItemStats, onData, onError, 45_000);
}

export async function fetchUserCloudReactions(_userId: string): Promise<{
  userReactions: Record<string, 'like' | 'dislike'>;
  itemViews: Record<string, number>;
}> {
  return backendRequest('/stats/me/reactions');
}

export async function syncReactionAndStatsToFirestore(params: {
  userId: string;
  itemId: string;
  itemType: CloudItemType;
  targetReaction: CloudReactionValue;
  targetUserViews: number;
}): Promise<{
  itemId: string;
  syncedReaction: 'like' | 'dislike' | null;
  syncedViews: number;
  stats: CloudItemStatsEntry;
}> {
  return backendRequest('/stats/sync', {
    method: 'POST',
    body: JSON.stringify({
      itemId: params.itemId,
      itemType: params.itemType,
      targetReaction: params.targetReaction,
      targetUserViews: params.targetUserViews,
    }),
  });
}

export async function clearUserReactionsInFirestore(_userId: string): Promise<void> {
  // Handled server-side if needed
}

// ============================================================================
// FLAGGED QUESTIONS
// ============================================================================

export async function fetchUserFlaggedQuestions(
  _userId: string
): Promise<Record<string, FlaggedQuestionRecord>> {
  return backendRequest<Record<string, FlaggedQuestionRecord>>('/flags');
}

export async function upsertFlaggedQuestionInFirestore(
  _userId: string,
  record: FlaggedQuestionRecord
): Promise<void> {
  await backendRequest(`/flags/${encodeURIComponent(record.questionId)}`, {
    method: 'PUT',
    body: JSON.stringify(record),
  });
}

export async function deleteFlaggedQuestionInFirestore(
  _userId: string,
  questionId: string
): Promise<void> {
  await backendRequest(`/flags/${encodeURIComponent(questionId)}`, {
    method: 'DELETE',
  });
}

export async function clearAllFlaggedQuestionsInFirestore(
  _userId: string
): Promise<void> {
  await backendRequest('/flags', { method: 'DELETE' });
}

// ============================================================================
// QUIZ ATTEMPTS
// ============================================================================

export async function fetchUserQuizAttempts(
  _userId: string
): Promise<QuizAttemptRecord[]> {
  return backendRequest<QuizAttemptRecord[]>('/assessments/quiz-attempts');
}

export async function createQuizAttemptInFirestore(
  _userId: string,
  attempt: QuizAttemptRecord
): Promise<void> {
  await backendRequest('/assessments/quiz-attempts', {
    method: 'POST',
    body: JSON.stringify(attempt),
  });
}

export async function clearUserQuizAttemptsInFirestore(
  _userId: string
): Promise<void> {
  await backendRequest('/assessments/quiz-attempts', { method: 'DELETE' });
}

// ============================================================================
// ADMIN USERS DIRECTORY & AUTH MANAGEMENT
// ============================================================================

export async function fetchAdminUsersDirectory(
  _adminEmail: string
): Promise<CloudUserDirectoryEntry[]> {
  return backendRequest<CloudUserDirectoryEntry[]>('/users/admin');
}

export function subscribeToAdminUsersDirectory(
  adminEmail: string,
  onData: (users: CloudUserDirectoryEntry[]) => void,
  onError?: (err: unknown) => void
): () => void {
  return createPollingSubscription(
    () => fetchAdminUsersDirectory(adminEmail),
    onData,
    onError,
    30_000
  );
}

export async function updateAdminUserStatus(params: {
  uid: string;
  status: CloudUserStatus;
  reason?: string;
}): Promise<void> {
  await backendRequest(`/users/admin/${encodeURIComponent(params.uid)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({
      status: params.status,
      reason: params.reason,
    }),
  });
}

export async function updateAdminUserDetails(
  params: UpdateAdminUserDetailsInput
): Promise<void> {
  const { uid, ...details } = params;
  await backendRequest(`/users/admin/${encodeURIComponent(uid)}`, {
    method: 'PATCH',
    body: JSON.stringify(details),
  });
}

export async function deleteAdminUserFromFirestore(uid: string): Promise<void> {
  await backendRequest(`/users/admin/${encodeURIComponent(uid)}`, {
    method: 'DELETE',
  });
}

export async function sendUserPasswordReset(_email: string): Promise<void> {
  throw new Error(
    'Password reset emails are managed by the backend administrator.'
  );
}

export async function updateCurrentAdminPassword(
  newPassword: string
): Promise<'updated' | 'linked'> {
  await backendRequest('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ newPassword }),
  });
  return 'updated';
}

// ============================================================================
// CONTENT OVERRIDES (QUIZ, WRITTEN, MATERIALS)
// ============================================================================

interface RawContentOverride {
  id: string;
  isDeleted: boolean;
  updatedAtMs: number;
  payload: Record<string, unknown>;
}

export async function fetchAllCloudQuizOverrides(): Promise<
  CloudQuizQuestionOverride[]
> {
  const rows = await backendRequest<RawContentOverride[]>(
    '/content/quiz?includeDeleted=true&limit=200'
  );
  return rows.map((row) => ({
    question: (row.payload.question ?? row.payload) as QuizQuestion,
    isDeleted: row.isDeleted,
    updatedAtMs: row.updatedAtMs,
  }));
}

export function subscribeToCloudQuizOverrides(
  onData: (items: CloudQuizQuestionOverride[]) => void,
  onError?: (err: unknown) => void
): () => void {
  return createPollingSubscription(
    fetchAllCloudQuizOverrides,
    onData,
    onError,
    60_000
  );
}

export async function upsertQuizQuestionInFirestore(
  question: QuizQuestion,
  isDeleted = false
): Promise<void> {
  if (isDeleted) {
    await backendRequest(`/content/quiz/${encodeURIComponent(question.id)}`, {
      method: 'DELETE',
    });
    return;
  }
  await backendRequest(`/content/quiz/${encodeURIComponent(question.id)}`, {
    method: 'PUT',
    body: JSON.stringify({ question }),
  });
}

export async function resetAllQuizOverridesInFirestore(): Promise<void> {
  await backendRequest('/content/quiz/reset', { method: 'POST' });
}

export async function fetchAllCloudWrittenOverrides(): Promise<
  CloudWrittenQuestionOverride[]
> {
  const rows = await backendRequest<RawContentOverride[]>(
    '/content/written?includeDeleted=true&limit=200'
  );
  return rows.map((row) => ({
    question: (row.payload.question ?? row.payload) as WrittenQuestion,
    isDeleted: row.isDeleted,
    updatedAtMs: row.updatedAtMs,
  }));
}

export function subscribeToCloudWrittenOverrides(
  onData: (items: CloudWrittenQuestionOverride[]) => void,
  onError?: (err: unknown) => void
): () => void {
  return createPollingSubscription(
    fetchAllCloudWrittenOverrides,
    onData,
    onError,
    60_000
  );
}

export async function upsertWrittenQuestionInFirestore(
  question: WrittenQuestion,
  isDeleted = false
): Promise<void> {
  if (isDeleted) {
    await backendRequest(`/content/written/${encodeURIComponent(question.id)}`, {
      method: 'DELETE',
    });
    return;
  }
  await backendRequest(`/content/written/${encodeURIComponent(question.id)}`, {
    method: 'PUT',
    body: JSON.stringify({ question }),
  });
}

export async function resetAllWrittenOverridesInFirestore(): Promise<void> {
  await backendRequest('/content/written/reset', { method: 'POST' });
}

export async function fetchAllCloudMaterialOverrides(): Promise<
  CloudMaterialOverride[]
> {
  const rows = await backendRequest<RawContentOverride[]>(
    '/content/materials?includeDeleted=true&limit=200'
  );
  return rows.map((row) => ({
    material: (row.payload.material ?? row.payload) as CloudMaterialOverride['material'],
    categoryId: String(row.payload.categoryId ?? 'general'),
    categoryName:
      typeof row.payload.categoryName === 'string'
        ? row.payload.categoryName
        : undefined,
    categorySubtitle:
      typeof row.payload.categorySubtitle === 'string'
        ? row.payload.categorySubtitle
        : undefined,
    categoryDescription:
      typeof row.payload.categoryDescription === 'string'
        ? row.payload.categoryDescription
        : undefined,
    isDeleted: row.isDeleted,
    updatedAtMs: row.updatedAtMs,
  }));
}

export function subscribeToCloudMaterialOverrides(
  onData: (items: CloudMaterialOverride[]) => void,
  onError?: (err: unknown) => void
): () => void {
  return createPollingSubscription(
    fetchAllCloudMaterialOverrides,
    onData,
    onError,
    60_000
  );
}

export async function upsertReadingMaterialInFirestore(
  payload: UpsertMaterialPayload,
  isDeleted = false
): Promise<void> {
  if (isDeleted) {
    await backendRequest(
      `/content/materials/${encodeURIComponent(payload.item.id)}`,
      { method: 'DELETE' }
    );
    return;
  }
  await backendRequest(
    `/content/materials/${encodeURIComponent(payload.item.id)}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        material: payload.item,
        categoryId: payload.categoryId,
        categoryName: payload.categoryName,
        categorySubtitle: payload.categorySubtitle,
        categoryDescription: payload.categoryDescription,
      }),
    }
  );
}

export async function resetAllMaterialOverridesInFirestore(): Promise<void> {
  await backendRequest('/content/materials/reset', { method: 'POST' });
}

// ============================================================================
// WORKSPACE & PREFERENCES
// ============================================================================

export async function updateUserTargetCadreInFirestore(
  _userId: string,
  targetCadreId: PscCadreId
): Promise<void> {
  await backendRequest('/workspace/preferences', {
    method: 'PUT',
    body: JSON.stringify({ targetCadreId }),
  });
}

export async function fetchUserWorkspaceBundle(
  _userId: string
): Promise<CloudUserWorkspaceBundle> {
  return backendRequest<CloudUserWorkspaceBundle>('/workspace');
}

export async function upsertWorkspacePreferencesInFirestore(
  _userId: string,
  payload: WorkspacePreferencesPayload
): Promise<void> {
  await backendRequest('/workspace/preferences', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function upsertWorkspaceSyllabusInFirestore(
  _userId: string,
  payload: WorkspaceSyllabusPayload
): Promise<void> {
  await backendRequest('/workspace/syllabus', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function upsertWorkspaceBookmarksInFirestore(
  _userId: string,
  payload: WorkspaceBookmarksPayload
): Promise<void> {
  await backendRequest('/workspace/bookmarks', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function upsertWorkspaceFlashcardsInFirestore(
  _userId: string,
  payload: Record<string, FlashcardProgress>
): Promise<void> {
  await backendRequest('/workspace/flashcards', {
    method: 'PUT',
    body: JSON.stringify({ items: payload }),
  });
}

export async function upsertWorkspaceLibraryInFirestore(
  _userId: string,
  payload: WorkspaceLibraryPayload
): Promise<void> {
  await backendRequest('/workspace/library', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

// ============================================================================
// WRITTEN PROGRESS & EVALUATIONS
// ============================================================================

export async function fetchUserWrittenProgress(
  _userId: string
): Promise<Record<string, WrittenQuestionProgress>> {
  return backendRequest<Record<string, WrittenQuestionProgress>>('/written/progress');
}

export async function upsertWrittenProgressInFirestore(
  _userId: string,
  record: WrittenQuestionProgress
): Promise<void> {
  await backendRequest(
    `/written/progress/${encodeURIComponent(record.questionId)}`,
    {
      method: 'PUT',
      body: JSON.stringify(record),
    }
  );
}

export async function clearUserWrittenProgressInFirestore(
  _userId: string
): Promise<void> {
  await backendRequest('/written/progress', { method: 'DELETE' });
}

export async function fetchUserWrittenEvaluations(
  _userId: string
): Promise<WrittenEvaluationRecord[]> {
  return backendRequest<WrittenEvaluationRecord[]>('/written/evaluations');
}

export async function createWrittenEvaluationInFirestore(
  _userId: string,
  record: WrittenEvaluationRecord
): Promise<void> {
  await backendRequest('/written/evaluations', {
    method: 'POST',
    body: JSON.stringify(record),
  });
}

export async function deleteWrittenEvaluationInFirestore(
  _userId: string,
  evalId: string
): Promise<void> {
  await backendRequest(`/written/evaluations/${encodeURIComponent(evalId)}`, {
    method: 'DELETE',
  });
}

export async function clearUserWrittenEvaluationsInFirestore(
  _userId: string
): Promise<void> {
  await backendRequest('/written/evaluations', { method: 'DELETE' });
}

// ============================================================================
// SIMULATION RUNS
// ============================================================================

export async function fetchUserSimulationRuns(
  _userId: string
): Promise<SimulationRunRecord[]> {
  return backendRequest<SimulationRunRecord[]>('/assessments/simulations');
}

export async function createSimulationRunInFirestore(
  _userId: string,
  run: SimulationRunRecord
): Promise<void> {
  await backendRequest('/assessments/simulations', {
    method: 'POST',
    body: JSON.stringify(run),
  });
}

export async function clearUserSimulationRunsInFirestore(
  _userId: string
): Promise<void> {
  await backendRequest('/assessments/simulations', { method: 'DELETE' });
}

// ============================================================================
// CONTACT & ERRATA INQUIRIES
// ============================================================================

export async function fetchUserContactInquiries(
  _userId: string
): Promise<ContactInquiryRecord[]> {
  return backendRequest<ContactInquiryRecord[]>('/inquiries/me');
}

export async function fetchAllContactInquiriesForAdmin(): Promise<
  ContactInquiryRecord[]
> {
  return backendRequest<ContactInquiryRecord[]>('/inquiries/admin');
}

export async function createContactInquiryInFirestore(
  _userId: string,
  inquiry: ContactInquiryRecord
): Promise<ContactInquiryRecord> {
  return backendRequest<ContactInquiryRecord>('/inquiries', {
    method: 'POST',
    body: JSON.stringify({
      id: inquiry.id,
      ticketCode: inquiry.ticketCode,
      name: inquiry.name,
      email: inquiry.email,
      subject: inquiry.reference || inquiry.category || 'Inquiry',
      category: inquiry.category,
      reference: inquiry.reference,
      message: inquiry.message,
      itemId: inquiry.reference || undefined,
    }),
  });
}

export async function updateContactInquiryAdminInFirestore(params: {
  inquiryId: string;
  status: InquiryStatus;
  adminReply?: string;
}): Promise<void> {
  await backendRequest(
    `/inquiries/admin/${encodeURIComponent(params.inquiryId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({
        status: params.status,
        adminReply: params.adminReply,
      }),
    }
  );
}

export async function deleteContactInquiryInFirestore(
  inquiryId: string
): Promise<void> {
  await backendRequest(`/inquiries/admin/${encodeURIComponent(inquiryId)}`, {
    method: 'DELETE',
  });
}

// ============================================================================
// LEADERBOARD
// ============================================================================

export async function fetchOwnLeaderboardEntry(
  _userId: string
): Promise<LeaderboardEntry | null> {
  return backendRequest<LeaderboardEntry | null>('/leaderboard/me');
}

export async function upsertLeaderboardEntryInFirestore(
  _userId: string,
  payload: Omit<LeaderboardEntry, 'createdAt' | 'updatedAt'>,
  options?: { overrideIsPublic?: boolean }
): Promise<LeaderboardEntry | null> {
  return backendRequest<LeaderboardEntry>('/leaderboard/me', {
    method: 'PUT',
    body: JSON.stringify({
      ...payload,
      ...(options?.overrideIsPublic !== undefined
        ? { isPublic: options.overrideIsPublic }
        : {}),
    }),
  });
}

export async function fetchPublicLeaderboard(
  limitCount = 50
): Promise<LeaderboardEntry[]> {
  return backendRequest<LeaderboardEntry[]>(`/leaderboard?limit=${limitCount}`);
}

export function subscribeToPublicLeaderboard(
  onData: (entries: LeaderboardEntry[]) => void,
  onError?: (err: unknown) => void,
  limitCount = 50
): () => void {
  return createPollingSubscription(
    () => fetchPublicLeaderboard(limitCount),
    onData,
    onError,
    45_000
  );
}
