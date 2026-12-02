import { throwProblem } from "../utils/problem";
import {
  browserTabSync,
  type SessionMessage,
  type TabSync,
} from "./session-tab-sync";

export interface IAuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  sessionExpiry: string;
  activeOrganizationIds?: string[];
  /** Public account handle (without "@"); null until claimed or backfilled. */
  handle?: string | null;
}

/**
 * Browser session snapshot (`AuthSession`). `csrfToken` is null when the CSRF
 * cookie is absent; `sessionId` is null in the bootstrap document because the
 * refresh cookie is scoped to `/api/v1/auth`.
 */
export interface AuthResponse {
  authenticated: true;
  csrfToken: string | null;
  sessionId: string | null;
  sessionExpiresAt: string;
  user: IAuthUser;
}

type SessionListener = (session: AuthResponse | null) => void;

const REFRESH_LEAD_TIME_MS = 5 * 60_000;
/** Rotates the cookie-backed session (`refreshCurrentSession`). */
export const SESSION_REFRESH_PATH = "/api/v1/auth/sessions/current/refresh";

/** Reads the cookie-backed session (`currentSession`), including its CSRF token. */
export const CURRENT_SESSION_PATH = "/api/v1/auth/sessions/current";

const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];

/** True for Materia's double-submit rejection (403 "invalid CSRF token"). */
const isCsrfRejection = async (response: Response): Promise<boolean> => {
  if (response.status !== 403) return false;
  try {
    const body: unknown = await response.clone().json();
    return (
      typeof body === "object" &&
      body !== null &&
      "detail" in body &&
      typeof body.detail === "string" &&
      /csrf/i.test(body.detail)
    );
  } catch {
    return false;
  }
};
const REFRESH_TIMEOUT_MS = 10_000;
/** Delay before a scheduled refresh that failed transiently tries again. */
const REFRESH_RETRY_MS = 30_000;

/**
 * Answers that end the session: the refresh cookie is missing, expired,
 * revoked or already rotated. Anything else (5xx, 429, network, timeout) is
 * transient and must not sign the user out.
 */
const isSessionRejection = (status: number): boolean =>
  status === 401 || status === 403;

/** Cancel one caller's wait without cancelling a refresh shared by other callers. */
function waitForRefresh<T>(
  promise: Promise<T>,
  signal?: AbortSignal | null,
): Promise<T> {
  if (!signal) return promise;
  return new Promise<T>((resolve, reject) => {
    const abort = () => {
      reject(
        signal.reason instanceof Error
          ? signal.reason
          : new DOMException("Request cancelled", "AbortError"),
      );
    };
    if (signal.aborted) {
      abort();
      return;
    }
    signal.addEventListener("abort", abort, { once: true });
    promise.then(resolve, reject).finally(() => {
      signal.removeEventListener("abort", abort);
    });
  });
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isNullableString = (value: unknown): value is string | null =>
  value === null || typeof value === "string";

const parseSession = (value: unknown): AuthResponse => {
  if (
    !isRecord(value) ||
    value.authenticated !== true ||
    !isNullableString(value.csrfToken) ||
    !isNullableString(value.sessionId) ||
    typeof value.sessionExpiresAt !== "string" ||
    !isRecord(value.user) ||
    typeof value.user.id !== "string" ||
    typeof value.user.email !== "string" ||
    typeof value.user.name !== "string"
  ) {
    throw new Error("Invalid web session response");
  }
  return {
    authenticated: true,
    csrfToken: value.csrfToken,
    sessionId: value.sessionId,
    sessionExpiresAt: value.sessionExpiresAt,
    user: {
      id: value.user.id,
      email: value.user.email,
      name: value.user.name,
      sessionExpiry: value.sessionExpiresAt,
      ...(typeof value.user.avatar === "string"
        ? { avatar: value.user.avatar }
        : {}),
      handle: typeof value.user.handle === "string" ? value.user.handle : null,
      activeOrganizationIds: Array.isArray(value.user.activeOrganizationIds)
        ? value.user.activeOrganizationIds.filter(
            (id): id is string => typeof id === "string",
          )
        : [],
    },
  };
};

/** Browser-session authority. Tokens remain in HttpOnly cookies and never enter JS. */
export class SessionClient {
  private session: AuthResponse | null = null;
  private readonly listeners = new Set<SessionListener>();
  private refreshRequest: Promise<AuthResponse> | null = null;
  private resyncRequest: Promise<AuthResponse> | null = null;
  /** Bumped whenever a rotated session is adopted (refresh, resync, login). */
  private generation = 0;
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;
  private baseUrl = "";
  private configured = false;
  private sync: TabSync | null = null;
  private readonly createSync: () => TabSync;

  /** @param createSync builds the cross-tab coordinator on first configure. */
  constructor(createSync: () => TabSync = browserTabSync) {
    this.createSync = createSync;
  }

  current(): AuthResponse | null {
    return this.session;
  }

  configure(baseUrl: string): void {
    this.baseUrl = baseUrl;
    this.configured = true;
    if (!this.sync) {
      this.sync = this.createSync();
      this.sync.subscribe(this.receive);
    }
  }

  csrfHeaders(): Record<string, string> {
    const token = this.session?.csrfToken;
    return token ? { "X-CSRF-Token": token } : {};
  }

  accept(value: unknown): AuthResponse {
    const session = this.adopt(parseSession(value));
    this.sync?.publish({ kind: "session", session });
    return session;
  }

  clear(): void {
    this.clearLocal();
    this.sync?.publish({ kind: "cleared" });
  }

  private adopt(session: AuthResponse): AuthResponse {
    this.session = session;
    this.generation += 1;
    this.scheduleRefresh(session);
    for (const listener of this.listeners) listener(session);
    return session;
  }

  private clearLocal(): void {
    this.session = null;
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = null;
    for (const listener of this.listeners) listener(null);
  }

  /** Adopt what a sibling tab rotated; never echoed back, so no loops. */
  private readonly receive = (message: SessionMessage): void => {
    if (message.kind === "cleared") {
      if (this.session) this.clearLocal();
      return;
    }
    try {
      const incoming = parseSession(message.session);
      const known = this.session;
      // A delayed message must not roll this tab back to an older session.
      if (
        known &&
        Date.parse(incoming.sessionExpiresAt) <
          Date.parse(known.sessionExpiresAt)
      ) {
        return;
      }
      this.adopt(incoming);
    } catch {
      // A malformed message is ignored; the next 403 resync still heals.
    }
  };

  subscribe(listener: SessionListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  async request(
    input: RequestInfo | URL,
    init: RequestInit = {},
  ): Promise<Response> {
    // Built per attempt: a refresh rotates the CSRF token, so the replay must
    // read the session again rather than reuse the first attempt's headers.
    const attempt = (): Promise<Response> => {
      const headers = new Headers(init.headers);
      const method = (init.method ?? "GET").toUpperCase();
      const token = this.session?.csrfToken;
      if (!SAFE_METHODS.includes(method) && token) {
        headers.set("X-CSRF-Token", token);
      }
      return fetch(input, { ...init, credentials: "include", headers });
    };
    const sentGeneration = this.generation;
    const response = await attempt();
    const url =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.href
          : input.url;
    const method = (init.method ?? "GET").toUpperCase();
    if (
      this.configured &&
      !SAFE_METHODS.includes(method) &&
      !url.includes(CURRENT_SESSION_PATH) &&
      (await isCsrfRejection(response))
    ) {
      // Another tab rotated the session, so this tab's CSRF token is stale.
      // The cookie holds the current one: read it back once and replay.
      try {
        await waitForRefresh(this.resync(), init.signal);
      } catch (error) {
        if (init.signal?.aborted) throw error;
        return response;
      }
      return attempt();
    }
    if (
      response.status !== 401 ||
      !this.configured ||
      url.includes(SESSION_REFRESH_PATH)
    ) {
      return response;
    }
    // A request sent before another refresh landed carries the superseded
    // cookie: that rotation already renewed the session, so replaying is
    // enough. A second rotation would only churn the CSRF proof and make the
    // other in-flight mutations fail with 403.
    if (this.generation !== sentGeneration) return attempt();
    // A lapsed access cookie is recoverable: rotate the session once and replay.
    // Without this, every caller (such as the Echo chat stream) surfaced
    // a raw "unauthorized" error instead of silently recovering.
    try {
      await waitForRefresh(this.refresh(), init.signal);
    } catch (error) {
      if (init.signal?.aborted) throw error;
      return response;
    }
    if (init.signal?.aborted)
      throw (
        init.signal.reason ??
        new DOMException("Request cancelled", "AbortError")
      );
    return attempt();
  }

  /**
   * Rotate the cookie-backed session. Concurrent callers share one request.
   * Only a rejected refresh clears the session; a transient failure rejects
   * and leaves it in place for a later attempt.
   */
  refresh(baseUrl = this.baseUrl): Promise<AuthResponse> {
    this.configure(baseUrl);
    if (this.refreshRequest) return this.refreshRequest;
    const requestedAt = Date.now();
    const sync = this.sync;
    const run = async (): Promise<AuthResponse> => {
      // Queued behind another tab's rotation: that tab already renewed the
      // session, so read it back instead of rotating a second time.
      if (this.session && sync && sync.lastRotation() >= requestedAt) {
        try {
          return await this.resync();
        } catch {
          // Could not read it back: rotate normally below.
        }
      }
      const session = await this.rotate(baseUrl);
      sync?.markRotation(Date.now());
      return session;
    };
    this.refreshRequest = (sync ? sync.exclusive(run) : run()).finally(() => {
      this.refreshRequest = null;
    });
    return this.refreshRequest;
  }

  private rotate(baseUrl: string): Promise<AuthResponse> {
    const hadSession = this.session !== null;
    const controller = new AbortController();
    const deadline = setTimeout(() => {
      controller.abort(
        new DOMException("Session refresh timed out", "TimeoutError"),
      );
    }, REFRESH_TIMEOUT_MS);
    return this.request(`${baseUrl}${SESSION_REFRESH_PATH}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.ok) return this.accept(await response.json());
        if (isSessionRejection(response.status)) {
          // Another tab may have rotated the shared refresh cookie first; its
          // replacement is already in the cookie jar, so adopt it.
          if (hadSession) {
            try {
              return await this.resync();
            } catch {
              // Nothing to adopt: the session really ended.
            }
          }
          this.clear();
        }
        return throwProblem(response, { fallback: "Session refresh failed" });
      })
      .finally(() => {
        clearTimeout(deadline);
      });
  }

  /**
   * Re-read the current session so the CSRF token matches the cookie again.
   * Sent directly: a 401 here must fail rather than start another refresh.
   */
  private resync(): Promise<AuthResponse> {
    if (this.resyncRequest) return this.resyncRequest;
    this.resyncRequest = fetch(`${this.baseUrl}${CURRENT_SESSION_PATH}`, {
      headers: { Accept: "application/json" },
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          await throwProblem(response, { fallback: "Session check failed" });
        }
        return this.accept(await response.json());
      })
      .finally(() => {
        this.resyncRequest = null;
      });
    return this.resyncRequest;
  }

  private scheduleRefresh(session: AuthResponse): void {
    this.armRefresh(
      Math.max(
        0,
        new Date(session.sessionExpiresAt).getTime() -
          Date.now() -
          REFRESH_LEAD_TIME_MS,
      ),
    );
  }

  private armRefresh(delay: number): void {
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = null;
    if (!this.configured) return;
    this.refreshTimer = setTimeout(() => {
      this.refresh().catch(() => {
        // A rejected session is already cleared; retry a transient failure.
        if (this.session) this.armRefresh(REFRESH_RETRY_MS);
      });
    }, delay);
  }
}

export const sessionClient = new SessionClient();
export { parseSession };
