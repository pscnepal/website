import { auth } from "../../lib/authSession";

export const BACKEND_API_BASE =
  (import.meta.env?.VITE_API_BASE_URL as string | undefined)?.replace(
    /\/+$/,
    "",
  ) || "/api/v1";

interface ApiSuccessEnvelope<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

interface ApiErrorEnvelope {
  success: false;
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
}

export async function backendRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (
    !headers.has("Content-Type") &&
    init.body &&
    !(init.body instanceof FormData)
  ) {
    headers.set("Content-Type", "application/json");
  }

  const currentUser = auth.currentUser;
  if (currentUser && !headers.has("Authorization")) {
    try {
      const token = await currentUser.getIdToken();
      headers.set("Authorization", `Bearer ${token}`);
    } catch {
      // Proceed without Bearer token if auth refresh fails
    }
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${BACKEND_API_BASE}${normalizedPath}`, {
    ...init,
    headers,
  });

  const payload = (await response.json().catch(() => null)) as
    | ApiSuccessEnvelope<T>
    | ApiErrorEnvelope
    | null;

  if (!response.ok || !payload || payload.success !== true) {
    const errPayload = payload as ApiErrorEnvelope | null;
    const message =
      errPayload?.error?.message ||
      `Backend request failed (${response.status} ${response.statusText})`;
    throw new Error(message);
  }

  return payload.data;
}
