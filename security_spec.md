# PSC Nepal Website — Security Specification

## 1. Authentication & Session Security
- **Token Storage & Transport**: The website stores a signed backend JWT in `localStorage` (`psc_nepal_auth_session_v1`) via [authSession.ts](file:///Users/ayub/Desktop/pscnepal/website/src/lib/authSession.ts) and transmits it only over `Authorization: Bearer <token>` headers in [backendClient.ts](file:///Users/ayub/Desktop/pscnepal/website/src/app/api/backendClient.ts) and [baseQuery.ts](file:///Users/ayub/Desktop/pscnepal/website/src/app/api/baseQuery.ts).
- **No Client-Side Secrets or Admin SDKs**: No Firebase client credentials, service account keys, or database rules are shipped in the frontend bundle.
- **Session Enforcement**: [AuthContext.tsx](file:///Users/ayub/Desktop/pscnepal/website/src/context/AuthContext.tsx) re-verifies the active session against `/api/v1/auth/me` and clears local user state immediately if the backend reports an invalid/suspended account or on sign-out.

## 2. Authorization & Admin Access
- UI routes under `/dashboard/*` are gated by `DashboardAdminGate` using `isDashboardAdmin`, while actual privilege enforcement is performed server-side by `requireAuth` and `requireAdmin` middleware in the backend.

## 3. Input & URL Handling
- External PDF URLs are routed through `/api/v1/pdf-proxy` ([urlHelpers.ts](file:///Users/ayub/Desktop/pscnepal/website/src/utils/urlHelpers.ts)), where the backend enforces SSRF protection (blocking private/loopback IPv4/IPv6 ranges, non-HTTP schemes, and embedded credentials) and verifies `%PDF-` magic bytes.
- Service Worker navigation fallback in [vite.config.ts](file:///Users/ayub/Desktop/pscnepal/website/vite.config.ts) explicitly excludes `/api/` routes (`navigateFallbackDenylist`).
