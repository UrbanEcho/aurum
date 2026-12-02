/**
 * Cross-tab coordination for the browser session.
 *
 * The refresh cookie is shared by every tab of the origin, but each tab keeps
 * its own copy of the CSRF proof. When one tab rotates the session, the other
 * tabs would keep sending a stale proof and fail with 403 until they resync.
 * Two standard APIs close that gap:
 *
 * - Web Locks (`navigator.locks`) so only one tab rotates at a time.
 * - BroadcastChannel so the other tabs adopt the rotated session at once.
 *
 * Both are optional. Without them the client degrades to its single-tab
 * behaviour: every tab rotates on its own and heals a stale proof by
 * re-reading the current session after a CSRF 403.
 */

const LOCK_NAME = "omnium-session-refresh";
const CHANNEL_NAME = "omnium-session";
const ROTATED_AT_KEY = "omnium:session-rotated-at";

/** What a tab tells its siblings about the session. */
export type SessionMessage =
  | { kind: "session"; session: unknown }
  | { kind: "cleared" };

export interface TabSync {
  /** Run `task` while no other tab runs one; runs it directly without locks. */
  exclusive<T>(task: () => Promise<T>): Promise<T>;
  /** Tell the other tabs about this tab's session. */
  publish(message: SessionMessage): void;
  /** Receive the other tabs' messages; returns the unsubscribe function. */
  subscribe(handler: (message: SessionMessage) => void): () => void;
  /** Epoch ms of the last rotation by any tab, or 0 when unknown. */
  lastRotation(): number;
  /** Record that this tab just rotated the session. */
  markRotation(at: number): void;
}

const isSessionMessage = (value: unknown): value is SessionMessage => {
  if (typeof value !== "object" || value === null || !("kind" in value)) {
    return false;
  }
  return (
    value.kind === "cleared" || (value.kind === "session" && "session" in value)
  );
};

const readStorage = (): Storage | null => {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    // Storage can be blocked (privacy modes, sandboxed frames).
    return null;
  }
};

/** Tab coordination backed by whichever browser APIs exist right now. */
export function browserTabSync(): TabSync {
  const locks = typeof navigator === "undefined" ? undefined : navigator.locks;
  const channel =
    typeof BroadcastChannel === "undefined"
      ? null
      : new BroadcastChannel(CHANNEL_NAME);
  return {
    exclusive: async (task) => {
      if (!locks) return task();
      return await locks.request(LOCK_NAME, { mode: "exclusive" }, task);
    },
    publish: (message) => {
      channel?.postMessage(message);
    },
    subscribe: (handler) => {
      if (!channel) return () => undefined;
      const listener = (event: MessageEvent<unknown>) => {
        if (isSessionMessage(event.data)) handler(event.data);
      };
      channel.addEventListener("message", listener);
      return () => {
        channel.removeEventListener("message", listener);
      };
    },
    lastRotation: () => {
      const stored = Number(readStorage()?.getItem(ROTATED_AT_KEY));
      return Number.isFinite(stored) ? stored : 0;
    },
    markRotation: (at) => {
      try {
        readStorage()?.setItem(ROTATED_AT_KEY, String(at));
      } catch {
        // Without the marker a queued tab rotates once more; still correct.
      }
    },
  };
}
