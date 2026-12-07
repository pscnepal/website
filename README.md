# PSC Nepal — Frontend Web Application

Bilingual (English & Nepali) Nepal Public Service Commission (Lok Sewa Aayog) preparation portal built with React 19, TypeScript, Vite, Tailwind CSS, Redux Toolkit, and RTK Query, backed by the [PSC Nepal Backend API](file:///Users/ayub/Desktop/pscnepal/backend/README.md).

## Features
- **Interactive PDF & Flipbook Reader**: Local PDF upload, URL streaming via `/api/v1/pdf-proxy`, IndexedDB offline caching, and realistic page-flip mode (`page-flip`, `pdfjs-dist`).
- **MCQ Quiz & OMR Exam Simulation**: Practice and timed exam modes with `-20%` PSC negative marking, flagged questions, and server-recorded attempts.
- **Written Practice & Self-Evaluator**: Structured 4-part rubric practice, draft persistence, and scorecard tracking.
- **Syllabus, Flashcards, Current Affairs, Notices & PYQs**: Comprehensive preparation tools for Section Officer, Nayab Subba, Kharidar, and NTC Computer Engineer.
- **Leaderboard & Community Reactions**: Public rankings, like/dislike/view counters, and ticketed contact/errata inquiries.
- **Admin Dashboard**: User directory management, inquiry triage, flagged question review, and quiz/written/material bank overrides.

## Tech Stack
- **UI**: React 19, React Router 7, Tailwind CSS 4, Motion, Lucide React
- **State & Data Fetching**: Redux Toolkit + RTK Query (`src/app/api/pscApi.ts`) + `backendClient.ts`
- **Offline Storage**: IndexedDB (`offlineDbService.ts`, `pdfLocalCacheService.ts`) + PWA (`vite-plugin-pwa`)
- **Build & Dev**: Vite 8 (proxies `/api/*` to the backend at `http://localhost:4000`)

## Folder Structure

```text
website/
├── public/              # Static assets & PWA icons
├── scripts/             # Icon generation script (sharp)
├── src/
│   ├── app/             # Redux store & RTK Query API client (backendClient.ts, pscApi.ts)
│   ├── components/      # UI components, AuthModal, quiz dialogs, dashboard tabs
│   ├── context/         # AuthContext & DashboardUsersContext
│   ├── data/            # Curated static PSC datasets (quiz, written, syllabus, materials)
│   ├── features/        # Redux slices (library, psc, quiz, reactions, settings, workspace, written)
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # JWT session manager (authSession.ts)
│   ├── pages/           # Route pages & admin dashboard pages
│   ├── services/        # API sync (cloudSyncService.ts), PDF, offline cache, chat engine
│   ├── types/           # TypeScript interfaces
│   └── utils/           # Helpers (errorHelpers, urlHelpers, leaderboardHelpers)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

1. Start the backend server first (see [backend/README.md](file:///Users/ayub/Desktop/pscnepal/backend/README.md)):
   ```bash
   cd ../backend && npm install && npm run dev
   ```
2. Install dependencies and start the website dev server:
   ```bash
   npm install
   npm run dev
   ```
   Vite runs on `http://localhost:3000` and proxies `/api/*` requests to `VITE_BACKEND_URL` (default `http://localhost:4000`).

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server (`vite`) |
| `npm run lint` | TypeScript check (`tsc --noEmit`) |
| `npm run build` | Production build (`vite build`) |
| `npm run start` | Preview production build (`vite preview --host 0.0.0.0 --port 3000`) |
| `npm run icons` | Generate app icons (`node scripts/generate-icons.js`) |

## Documentation
- [Requirements](file:///Users/ayub/Desktop/pscnepal/website/requirement.md)
- [Implementation Architecture](file:///Users/ayub/Desktop/pscnepal/website/implementation.md)
- [Security Specification](file:///Users/ayub/Desktop/pscnepal/website/security_spec.md)
