import { BACKEND_API_BASE } from "../app/api/backendClient";

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: "admin" | "aspirant";
  emailVerified: boolean;
  getIdToken: () => Promise<string>;
}

interface StoredSession {
  token: string;
  user: {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    role: "admin" | "aspirant";
    emailVerified: boolean;
  };
}

const SESSION_STORAGE_KEY = "psc_nepal_auth_session_v1";

type AuthListener = (user: AppUser | null) => void;
const listeners = new Set<AuthListener>();

let cachedToken: string | null = null;
let cachedUser: AppUser | null = null;

function hydrateFromStorage(): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as StoredSession;
    if (!parsed?.token || !parsed?.user?.uid) return;
    cachedToken = parsed.token;
    cachedUser = buildAppUser(parsed.user, parsed.token);
  } catch {
    // Ignore malformed session storage
  }
}

function buildAppUser(raw: StoredSession["user"], token: string): AppUser {
  return {
    uid: raw.uid,
    email: raw.email ?? null,
    displayName: raw.displayName ?? null,
    photoURL: raw.photoURL ?? null,
    role: raw.role === "admin" ? "admin" : "aspirant",
    emailVerified: raw.emailVerified !== false,
    getIdToken: async () => cachedToken || token,
  };
}

function persistSession(session: StoredSession | null): AppUser | null {
  if (!session) {
    cachedToken = null;
    cachedUser = null;
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    notifyListeners();
    return null;
  }

  cachedToken = session.token;
  cachedUser = buildAppUser(session.user, session.token);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  }
  notifyListeners();
  return cachedUser;
}

function notifyListeners(): void {
  for (const listener of listeners) {
    try {
      listener(cachedUser);
    } catch {
      // Ignore listener errors
    }
  }
}

hydrateFromStorage();

export const auth = {
  get currentUser(): AppUser | null {
    return cachedUser;
  },
  getToken(): string | null {
    return cachedToken;
  },
  onAuthStateChanged(listener: AuthListener): () => void {
    listeners.add(listener);
    queueMicrotask(() => listener(cachedUser));
    return () => {
      listeners.delete(listener);
    };
  },
  async signOut(): Promise<void> {
    persistSession(null);
  },
};

async function postAuth<T>(
  path: string,
  body: Record<string, unknown>,
): Promise<T> {
  const res = await fetch(`${BACKEND_API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = (await res.json().catch(() => null)) as
    | { success: true; data: T }
    | { success: false; error?: { message?: string } }
    | null;

  if (!res.ok || !json || json.success !== true) {
    const msg =
      (json && "error" in json ? json.error?.message : undefined) ||
      `Authentication failed (${res.status})`;
    throw new Error(msg);
  }
  return json.data;
}

export async function loginWithEmailSession(
  email: string,
  password: string,
): Promise<AppUser> {
  const result = await postAuth<StoredSession>("/auth/login", {
    email,
    password,
  });
  return persistSession(result)!;
}

export async function registerWithEmailSession(
  email: string,
  password: string,
  displayName: string,
): Promise<AppUser> {
  const result = await postAuth<StoredSession>("/auth/register", {
    email,
    password,
    displayName,
  });
  return persistSession(result)!;
}

export async function loginWithGoogleIdTokenSession(
  idToken: string,
): Promise<AppUser> {
  const result = await postAuth<StoredSession>("/auth/google", { idToken });
  return persistSession(result)!;
}

export async function refreshSessionFromBackend(): Promise<AppUser | null> {
  if (!cachedToken) return null;
  try {
    const res = await fetch(`${BACKEND_API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${cachedToken}` },
    });
    if (!res.ok) {
      return persistSession(null);
    }
    const json = (await res.json()) as {
      success: boolean;
      data?: { user?: StoredSession["user"] };
    };
    if (!json.success || !json.data?.user) {
      return persistSession(null);
    }
    return persistSession({ token: cachedToken, user: json.data.user });
  } catch {
    return cachedUser;
  }
}

export function clearAuthSession(): void {
  persistSession(null);
}
