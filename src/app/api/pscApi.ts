import { createApi } from '@reduxjs/toolkit/query/react';
import {
  createContactInquiryInFirestore,
  deleteAdminUserFromFirestore,
  deleteContactInquiryInFirestore,
  fetchAdminUsersDirectory,
  fetchAllCloudItemStats,
  fetchAllCloudMaterialOverrides,
  fetchAllCloudQuizOverrides,
  fetchAllCloudWrittenOverrides,
  fetchAllContactInquiriesForAdmin,
  fetchUserCloudReactions,
  fetchUserContactInquiries,
  fetchUserFlaggedQuestions,
  syncReactionAndStatsToFirestore,
  updateAdminUserDetails,
  updateAdminUserStatus,
  updateContactInquiryAdminInFirestore,
} from '../../services/cloudSyncService';
import type {
  CloudItemStatsEntry,
  CloudItemType,
  CloudMaterialOverride,
  CloudQuizQuestionOverride,
  CloudReactionValue,
  CloudUserDirectoryEntry,
  CloudUserStatus,
  CloudWrittenQuestionOverride,
  ContactInquiryRecord,
  FlaggedQuestionRecord,
  InquiryStatus,
  UpdateAdminUserDetailsInput,
} from '../../types';
import { backendRequest } from './backendClient';
import { appBaseQuery } from './baseQuery';

export const pscApi = createApi({
  reducerPath: 'pscApi',
  baseQuery: appBaseQuery,
  refetchOnReconnect: true,
  tagTypes: [
    'ItemStats',
    'QuizBank',
    'WrittenBank',
    'Materials',
    'UserFlags',
    'UserReactions',
    'ContactInquiries',
    'AdminInquiries',
    'AdminUsers',
    'RemoteAsset',
    'Leaderboard',
    'QuizAttempts',
    'SimulationRuns',
    'Workspace',
    'WrittenProgress',
    'WrittenEvaluations',
    'Resources',
    'AdminAnalytics',
  ],
  endpoints: (builder) => ({
    // -----------------------------------------------------------------------
    // HTTP / Asset Requests via fetchBaseQuery
    // -----------------------------------------------------------------------
    fetchBinaryAsset: builder.query<Blob, string>({
      query: (url) => ({
        url,
        responseHandler: async (response) => {
          if (!response.ok) {
            throw new Error(`Asset fetch failed (${response.status})`);
          }
          return response.blob();
        },
      }),
      keepUnusedDataFor: 60,
      providesTags: (_result, _error, url) => [{ type: 'RemoteAsset', id: url }],
    }),

    // -----------------------------------------------------------------------
    // Public Cloud-First Community & Question/Material Catalog Queries
    // -----------------------------------------------------------------------
    getCloudItemStats: builder.query<
      Record<string, CloudItemStatsEntry>,
      void
    >({
      query: () => ({
        kind: 'firestore',
        operation: 'fetchAllCloudItemStats',
        run: () => fetchAllCloudItemStats(),
      }),
      providesTags: ['ItemStats'],
    }),

    getCloudQuizBank: builder.query<CloudQuizQuestionOverride[], void>({
      query: () => ({
        kind: 'firestore',
        operation: 'fetchAllCloudQuizOverrides',
        run: () => fetchAllCloudQuizOverrides(),
      }),
      providesTags: ['QuizBank'],
    }),

    getCloudWrittenBank: builder.query<CloudWrittenQuestionOverride[], void>({
      query: () => ({
        kind: 'firestore',
        operation: 'fetchAllCloudWrittenOverrides',
        run: () => fetchAllCloudWrittenOverrides(),
      }),
      providesTags: ['WrittenBank'],
    }),

    getCloudMaterials: builder.query<CloudMaterialOverride[], void>({
      query: () => ({
        kind: 'firestore',
        operation: 'fetchAllCloudMaterialOverrides',
        run: () => fetchAllCloudMaterialOverrides(),
      }),
      providesTags: ['Materials'],
    }),

    // -----------------------------------------------------------------------
    // Authenticated Aspirant User Cloud Queries & Mutations
    // -----------------------------------------------------------------------
    getUserFlaggedQuestions: builder.query<
      Record<string, FlaggedQuestionRecord>,
      string
    >({
      query: (userId) => ({
        kind: 'firestore',
        operation: 'fetchUserFlaggedQuestions',
        run: () => fetchUserFlaggedQuestions(userId),
      }),
      providesTags: ['UserFlags'],
    }),

    getUserCloudReactions: builder.query<
      {
        userReactions: Record<string, 'like' | 'dislike'>;
        itemViews: Record<string, number>;
      },
      string
    >({
      query: (userId) => ({
        kind: 'firestore',
        operation: 'fetchUserCloudReactions',
        run: () => fetchUserCloudReactions(userId),
      }),
      providesTags: ['UserReactions'],
    }),

    syncReactionAndStats: builder.mutation<
      {
        itemId: string;
        syncedReaction: 'like' | 'dislike' | null;
        syncedViews: number;
        stats: CloudItemStatsEntry;
      },
      {
        userId: string;
        itemId: string;
        itemType: CloudItemType;
        targetReaction: CloudReactionValue;
        targetUserViews: number;
      }
    >({
      query: (params) => ({
        kind: 'firestore',
        operation: 'syncReactionAndStatsToFirestore',
        run: () => syncReactionAndStatsToFirestore(params),
      }),
      invalidatesTags: ['UserReactions', 'ItemStats'],
    }),

    // -----------------------------------------------------------------------
    // Contact & Errata Inquiries (User & Admin)
    // -----------------------------------------------------------------------
    getUserContactInquiries: builder.query<ContactInquiryRecord[], string>({
      query: (userId) => ({
        kind: 'firestore',
        operation: 'fetchUserContactInquiries',
        run: () => fetchUserContactInquiries(userId),
      }),
      providesTags: ['ContactInquiries'],
    }),

    createContactInquiry: builder.mutation<
      ContactInquiryRecord,
      { userId: string; inquiry: ContactInquiryRecord }
    >({
      query: ({ userId, inquiry }) => ({
        kind: 'firestore',
        operation: 'createContactInquiryInFirestore',
        run: () => createContactInquiryInFirestore(userId, inquiry),
      }),
      invalidatesTags: ['ContactInquiries', 'AdminInquiries'],
    }),

    getAdminContactInquiries: builder.query<ContactInquiryRecord[], void>({
      query: () => ({
        kind: 'firestore',
        operation: 'fetchAllContactInquiriesForAdmin',
        run: () => fetchAllContactInquiriesForAdmin(),
      }),
      providesTags: ['AdminInquiries'],
    }),

    updateAdminInquiry: builder.mutation<
      null,
      { inquiryId: string; status: InquiryStatus; adminReply?: string }
    >({
      query: (params) => ({
        kind: 'firestore',
        operation: 'updateContactInquiryAdminInFirestore',
        run: async () => {
          await updateContactInquiryAdminInFirestore(params);
          return null;
        },
      }),
      invalidatesTags: ['AdminInquiries', 'ContactInquiries'],
    }),

    deleteContactInquiry: builder.mutation<null, string>({
      query: (inquiryId) => ({
        kind: 'firestore',
        operation: 'deleteContactInquiryInFirestore',
        run: async () => {
          await deleteContactInquiryInFirestore(inquiryId);
          return null;
        },
      }),
      invalidatesTags: ['AdminInquiries', 'ContactInquiries'],
    }),

    // -----------------------------------------------------------------------
    // Super Admin Users Directory & Management
    // -----------------------------------------------------------------------
    getAdminUsersDirectory: builder.query<CloudUserDirectoryEntry[], string>({
      query: (adminEmail) => ({
        kind: 'firestore',
        operation: 'fetchAdminUsersDirectory',
        run: () => fetchAdminUsersDirectory(adminEmail),
      }),
      providesTags: ['AdminUsers'],
    }),

    updateAdminUserStatus: builder.mutation<
      null,
      { uid: string; status: CloudUserStatus; reason?: string }
    >({
      query: (params) => ({
        kind: 'firestore',
        operation: 'updateAdminUserStatus',
        run: async () => {
          await updateAdminUserStatus(params);
          return null;
        },
      }),
      invalidatesTags: ['AdminUsers'],
    }),

    updateAdminUserDetails: builder.mutation<null, UpdateAdminUserDetailsInput>(
      {
        query: (params) => ({
          kind: 'firestore',
          operation: 'updateAdminUserDetails',
          run: async () => {
            await updateAdminUserDetails(params);
            return null;
          },
        }),
        invalidatesTags: ['AdminUsers'],
      }
    ),

    deleteAdminUser: builder.mutation<null, string>({
      query: (uid) => ({
        kind: 'firestore',
        operation: 'deleteAdminUserFromFirestore',
        run: async () => {
          await deleteAdminUserFromFirestore(uid);
          return null;
        },
      }),
      invalidatesTags: ['AdminUsers'],
    }),

    // -----------------------------------------------------------------------
    // Node.js / Express Backend REST Endpoints (/api/v1/*)
    // -----------------------------------------------------------------------
    getBackendHealth: builder.query<
      {
        status: 'ok';
        service: string;
        environment: string;
        uptimeSeconds: number;
        timestamp: string;
      },
      void
    >({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:health',
        run: () => backendRequest('/health'),
      }),
    }),

    bootstrapBackendUser: builder.mutation<CloudUserDirectoryEntry, void>({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:bootstrapUser',
        run: () =>
          backendRequest<CloudUserDirectoryEntry>('/users/bootstrap', {
            method: 'POST',
          }),
      }),
    }),

    getPublicLeaderboard: builder.query<
      Record<string, unknown>[],
      { limit?: number; cadreId?: string } | void
    >({
      query: (params) => ({
        kind: 'firestore',
        operation: 'backend:getPublicLeaderboard',
        run: () => {
          const qs = new URLSearchParams();
          if (params?.limit) qs.set('limit', String(params.limit));
          if (params?.cadreId) qs.set('cadreId', params.cadreId);
          const suffix = qs.toString() ? `?${qs.toString()}` : '';
          return backendRequest<Record<string, unknown>[]>(
            `/leaderboard${suffix}`
          );
        },
      }),
      providesTags: ['Leaderboard'],
    }),

    getOwnLeaderboard: builder.query<Record<string, unknown> | null, void>({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:getOwnLeaderboard',
        run: () => backendRequest('/leaderboard/me'),
      }),
      providesTags: ['Leaderboard'],
    }),

    upsertOwnLeaderboard: builder.mutation<
      Record<string, unknown>,
      Record<string, unknown>
    >({
      query: (body) => ({
        kind: 'firestore',
        operation: 'backend:upsertOwnLeaderboard',
        run: () =>
          backendRequest('/leaderboard/me', {
            method: 'PUT',
            body: JSON.stringify(body),
          }),
      }),
      invalidatesTags: ['Leaderboard'],
    }),

    updateLeaderboardVisibility: builder.mutation<
      { isPublic: boolean },
      { isPublic: boolean }
    >({
      query: (body) => ({
        kind: 'firestore',
        operation: 'backend:updateLeaderboardVisibility',
        run: () =>
          backendRequest('/leaderboard/me/visibility', {
            method: 'PATCH',
            body: JSON.stringify(body),
          }),
      }),
      invalidatesTags: ['Leaderboard'],
    }),

    getQuizAttempts: builder.query<
      Record<string, unknown>[],
      { limit?: number } | void
    >({
      query: (params) => ({
        kind: 'firestore',
        operation: 'backend:getQuizAttempts',
        run: () => {
          const suffix = params?.limit ? `?limit=${params.limit}` : '';
          return backendRequest(`/assessments/quiz-attempts${suffix}`);
        },
      }),
      providesTags: ['QuizAttempts'],
    }),

    createQuizAttempt: builder.mutation<
      Record<string, unknown>,
      Record<string, unknown>
    >({
      query: (body) => ({
        kind: 'firestore',
        operation: 'backend:createQuizAttempt',
        run: () =>
          backendRequest('/assessments/quiz-attempts', {
            method: 'POST',
            body: JSON.stringify(body),
          }),
      }),
      invalidatesTags: ['QuizAttempts', 'Leaderboard'],
    }),

    getSimulationRuns: builder.query<
      Record<string, unknown>[],
      { limit?: number } | void
    >({
      query: (params) => ({
        kind: 'firestore',
        operation: 'backend:getSimulationRuns',
        run: () => {
          const suffix = params?.limit ? `?limit=${params.limit}` : '';
          return backendRequest(`/assessments/simulations${suffix}`);
        },
      }),
      providesTags: ['SimulationRuns'],
    }),

    createSimulationRun: builder.mutation<
      Record<string, unknown>,
      Record<string, unknown>
    >({
      query: (body) => ({
        kind: 'firestore',
        operation: 'backend:createSimulationRun',
        run: () =>
          backendRequest('/assessments/simulations', {
            method: 'POST',
            body: JSON.stringify(body),
          }),
      }),
      invalidatesTags: ['SimulationRuns', 'Leaderboard'],
    }),

    getWorkspaceBundle: builder.query<Record<string, unknown>, void>({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:getWorkspaceBundle',
        run: () => backendRequest('/workspace'),
      }),
      providesTags: ['Workspace'],
    }),

    upsertWorkspaceSection: builder.mutation<
      { updated: boolean; section: string },
      {
        section: 'preferences' | 'syllabus' | 'bookmarks' | 'flashcards' | 'library';
        payload: Record<string, unknown>;
      }
    >({
      query: ({ section, payload }) => ({
        kind: 'firestore',
        operation: 'backend:upsertWorkspaceSection',
        run: () =>
          backendRequest(`/workspace/${section}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
          }),
      }),
      invalidatesTags: ['Workspace'],
    }),

    getWrittenProgress: builder.query<Record<string, unknown>, void>({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:getWrittenProgress',
        run: () => backendRequest('/written/progress'),
      }),
      providesTags: ['WrittenProgress'],
    }),

    upsertWrittenProgress: builder.mutation<
      Record<string, unknown>,
      { questionId: string; payload: Record<string, unknown> }
    >({
      query: ({ questionId, payload }) => ({
        kind: 'firestore',
        operation: 'backend:upsertWrittenProgress',
        run: () =>
          backendRequest(`/written/progress/${encodeURIComponent(questionId)}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
          }),
      }),
      invalidatesTags: ['WrittenProgress'],
    }),

    getWrittenEvaluations: builder.query<Record<string, unknown>[], void>({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:getWrittenEvaluations',
        run: () => backendRequest('/written/evaluations'),
      }),
      providesTags: ['WrittenEvaluations'],
    }),

    createWrittenEvaluation: builder.mutation<
      Record<string, unknown>,
      Record<string, unknown>
    >({
      query: (body) => ({
        kind: 'firestore',
        operation: 'backend:createWrittenEvaluation',
        run: () =>
          backendRequest('/written/evaluations', {
            method: 'POST',
            body: JSON.stringify(body),
          }),
      }),
      invalidatesTags: ['WrittenEvaluations', 'Leaderboard'],
    }),

    getPublicResources: builder.query<
      Record<string, unknown>[],
      {
        resourceType:
          | 'current-affairs'
          | 'notices'
          | 'pyqs'
          | 'syllabus'
          | 'flashcards'
          | 'simulation-presets';
        cadreId?: string;
        category?: string;
        search?: string;
        limit?: number;
        offset?: number;
      }
    >({
      query: ({ resourceType, ...params }) => ({
        kind: 'firestore',
        operation: 'backend:getPublicResources',
        run: () => {
          const qs = new URLSearchParams();
          if (params.cadreId) qs.set('cadreId', params.cadreId);
          if (params.category) qs.set('category', params.category);
          if (params.search) qs.set('search', params.search);
          if (params.limit) qs.set('limit', String(params.limit));
          if (params.offset !== undefined) qs.set('offset', String(params.offset));
          const suffix = qs.toString() ? `?${qs.toString()}` : '';
          return backendRequest(`/resources/${resourceType}${suffix}`);
        },
      }),
      providesTags: ['Resources'],
    }),

    sendAssistantChat: builder.mutation<
      {
        reply: string;
        detectedLanguage: 'ne' | 'en';
        cadreId: string;
        sources: Array<{ type: string; id: string; title: string }>;
      },
      { message: string; cadreId?: string }
    >({
      query: (body) => ({
        kind: 'firestore',
        operation: 'backend:assistantChat',
        run: () =>
          backendRequest('/assistant/chat', {
            method: 'POST',
            body: JSON.stringify(body),
          }),
      }),
    }),

    getAdminAnalyticsSummary: builder.query<Record<string, unknown>, void>({
      query: () => ({
        kind: 'firestore',
        operation: 'backend:adminAnalyticsSummary',
        run: () => backendRequest('/admin/analytics/summary'),
      }),
      providesTags: ['AdminAnalytics'],
    }),
  }),
});

export const {
  useLazyFetchBinaryAssetQuery,
  useGetUserContactInquiriesQuery,
  useCreateContactInquiryMutation,
  useGetAdminContactInquiriesQuery,
  useUpdateAdminInquiryMutation,
  useDeleteContactInquiryMutation,
  useLazyGetAdminUsersDirectoryQuery,
  useUpdateAdminUserStatusMutation,
  useUpdateAdminUserDetailsMutation,
  useDeleteAdminUserMutation,
  useGetBackendHealthQuery,
  useBootstrapBackendUserMutation,
  useGetPublicLeaderboardQuery,
  useGetOwnLeaderboardQuery,
  useUpsertOwnLeaderboardMutation,
  useUpdateLeaderboardVisibilityMutation,
  useGetQuizAttemptsQuery,
  useCreateQuizAttemptMutation,
  useGetSimulationRunsQuery,
  useCreateSimulationRunMutation,
  useGetWorkspaceBundleQuery,
  useUpsertWorkspaceSectionMutation,
  useGetWrittenProgressQuery,
  useUpsertWrittenProgressMutation,
  useGetWrittenEvaluationsQuery,
  useCreateWrittenEvaluationMutation,
  useGetPublicResourcesQuery,
  useSendAssistantChatMutation,
  useGetAdminAnalyticsSummaryQuery,
} = pscApi;
