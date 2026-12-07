# PSC Nepal Website — Implementation Architecture

## 1. Pure API-Driven Frontend
The website is a Vite + React SPA that communicates exclusively with the Node.js/Express backend via `/api/v1/*`:
- **Dev & Preview Proxy**: [vite.config.ts](file:///Users/ayub/Desktop/pscnepal/website/vite.config.ts) proxies all `/api` requests to `process.env.VITE_BACKEND_URL || 'http://localhost:4000'`.
- **HTTP Client**: [backendClient.ts](file:///Users/ayub/Desktop/pscnepal/website/src/app/api/backendClient.ts) reads `VITE_API_BASE_URL` (default `/api/v1`), attaches the JWT Bearer token from `auth.currentUser`, and unwraps `{ success: true, data }` responses.
- **RTK Query**: [pscApi.ts](file:///Users/ayub/Desktop/pscnepal/website/src/app/api/pscApi.ts) exposes typed queries and mutations for health, auth bootstrap, leaderboard, quiz attempts, simulations, workspace, written progress/evaluations, resources, assistant chat, inquiries, user management, and admin analytics.
- **Cloud Sync Adapter**: [cloudSyncService.ts](file:///Users/ayub/Desktop/pscnepal/website/src/services/cloudSyncService.ts) routes all legacy sync functions through `backendRequest(...)`.

## 2. Authentication Flow
- [authSession.ts](file:///Users/ayub/Desktop/pscnepal/website/src/lib/authSession.ts) stores the active JWT and `AppUser` in `localStorage` (`psc_nepal_auth_session_v1`) and notifies listeners via `auth.onAuthStateChanged`.
- [AuthContext.tsx](file:///Users/ayub/Desktop/pscnepal/website/src/context/AuthContext.tsx) manages login, registration, sign-out, post-login cloud hydration, and periodic `/api/v1/auth/me` session verification, rendering [AuthModal.tsx](file:///Users/ayub/Desktop/pscnepal/website/src/components/auth/AuthModal.tsx) whenever sign-in is triggered.

## 3. State Management & Persistence
- Redux Toolkit slices under `src/features/` manage local UI and study state, with middleware in [store.ts](file:///Users/ayub/Desktop/pscnepal/website/src/app/store.ts) syncing mutations to the backend when authenticated.
- Static PSC datasets remain in `src/data/` and are merged with backend content overrides fetched from `/api/v1/content/*`.
- PDFs and offline study packs are cached locally in IndexedDB via `pdfLocalCacheService.ts` and `offlineDbService.ts`.
