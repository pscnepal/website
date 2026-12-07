# PSC Nepal Website — Requirements Specification

## 1. Overview
The PSC Nepal website is a client-side SPA/PWA for Nepal Lok Sewa Aayog aspirants. All authentication, persistence, scoring verification, and administrative actions are delegated to the backend REST API (`/api/v1/*`).

## 2. Functional Requirements

### FR-1: Authentication & Session
- Provide an in-app Email/Password Sign-In and Registration modal ([AuthModal.tsx](file:///Users/ayub/Desktop/pscnepal/website/src/components/auth/AuthModal.tsx)).
- Persist JWT session state locally ([authSession.ts](file:///Users/ayub/Desktop/pscnepal/website/src/lib/authSession.ts)) and automatically attach `Authorization: Bearer <token>` to all API requests.
- Periodically validate session status against `/api/v1/auth/me` and clear local account state on sign-out or account suspension.

### FR-2: Study & Assessment Workflows
- **Reader**: Support local PDF files, `/api/v1/pdf-proxy` URL streaming, reading progress, and flipbook/standard viewing modes.
- **Quiz & OMR Simulation**: Support study and timed exam modes, `-20%` negative marking, question flagging, and syncing attempts to `/api/v1/assessments/*`.
- **Written Practice & Evaluator**: Persist question progress, drafts, and 4-part rubric evaluations via `/api/v1/written/*`.
- **Workspace Sync**: Sync preferences, syllabus completion, bookmarks, flashcards, and library stats via `/api/v1/workspace`.

### FR-3: Community & Support
- Display public leaderboard rankings (`/api/v1/leaderboard`) and allow users to toggle visibility.
- Track item likes, dislikes, and views (`/api/v1/stats`).
- Allow users to submit ticketed contact/errata inquiries and track editorial replies (`/api/v1/inquiries`).

### FR-4: Admin Dashboard
- Restrict `/dashboard/*` routes to verified admin users.
- Provide user directory management (`/api/v1/users/admin/*`), inquiry resolution (`/api/v1/inquiries/admin/*`), flagged question review (`/api/v1/flags/admin`), and content overrides (`/api/v1/content/*`).

## 3. Non-Functional Requirements
- **Strict TypeScript**: `tsc --noEmit` with `noUnusedLocals` and `noUnusedParameters` must pass with zero errors.
- **Offline Resilience**: Cache reading PDFs and static assets in IndexedDB/Service Worker while keeping `/api/*` excluded from Service Worker navigation fallback.
- **Zero Direct Cloud DB Dependencies**: No client-side Firebase SDK or Express server code in `website/`.
