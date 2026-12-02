/**
 * Outcome of a conditional catalog read: a new snapshot, or confirmation
 * (HTTP 304) that the snapshot identified by the validator sent is current.
 */
export type ConditionalRead<T> =
  | { status: "modified"; value: T; etag?: string | null }
  | { status: "not-modified" };

interface CacheEntry<T> {
  value?: T;
  /** Validator of `value` (HTTP ETag), sent back as `If-None-Match`. */
  etag?: string;
  /** Request sequence that produced `value`; older responses never replace it. */
  valueSequence: number;
  expiresAt: number;
  promise?: Promise<T>;
  /** Request sequence of the in-flight `promise`. */
  promiseSequence: number;
  startedAt?: number;
  touchedAt: number;
  /** Responses from requests issued at or before this sequence are stale. */
  invalidatedSequence: number;
}

/**
 * Cache-key prefix shared by every snapshot of a scope. A locale's prefix
 * also covers its projects, so invalidating it marks them stale too.
 */
export const catalogScopePrefix = (
  localeId: string,
  projectId?: string | null,
): string =>
  projectId ? `scope:${localeId}:${projectId}:` : `scope:${localeId}:`;

/**
 * Cache-key prefix of exactly one scope: a project, or the locale root
 * (`_`). Snapshots are stored under it, so `catalogScopePrefix` of the same
 * scope or of its locale always matches them.
 */
export const catalogScopeKey = (
  localeId: string,
  projectId?: string | null,
): string => `scope:${localeId}:${projectId?.length ? projectId : "_"}:`;

const DEFAULT_TTL_MS = 30_000;
const MAX_ENTRIES = 64;
/** An in-flight read older than this is abandoned and re-issued. */
const DEFAULT_INFLIGHT_TIMEOUT_MS = 30_000;

/**
 * Small bounded, stale-while-revalidate cache for authenticated catalog reads.
 *
 * Dataset versions are immutable, while scope listings are invalidated after
 * mutations and lifecycle events. Invalidation marks a snapshot stale instead
 * of discarding it, so surfaces keep showing it (`peek`) while the next read
 * fetches a fresh one. In-flight requests are shared so opening multiple map
 * surfaces cannot duplicate the same catalog read, and a response never
 * replaces a snapshot from a newer request.
 */
export class CatalogReadCache {
  private readonly entries = new Map<string, CacheEntry<unknown>>();
  private readonly listeners = new Set<() => void>();
  private revision = 0;
  /** Invalidations per key prefix ("" = everything), for scoped revisions. */
  private readonly invalidations = new Map<string, number>();
  private sequence = 0;
  private pendingNotify: ReturnType<typeof setTimeout> | undefined;
  private readonly ttlMs: number;
  private readonly maxEntries: number;
  private readonly inflightTimeoutMs: number;

  constructor(
    ttlMs = DEFAULT_TTL_MS,
    maxEntries = MAX_ENTRIES,
    inflightTimeoutMs = DEFAULT_INFLIGHT_TIMEOUT_MS,
  ) {
    this.ttlMs = ttlMs;
    this.maxEntries = maxEntries;
    this.inflightTimeoutMs = inflightTimeoutMs;
  }

  /** Last successful value (fresh or stale) for display while a read refreshes. */
  peek<T>(key: string, fallback: T): T {
    return (this.entries.get(key)?.value as T | undefined) ?? fallback;
  }

  read<T>(key: string, loader: () => Promise<T>): Promise<T> {
    return this.readConditional<T>(key, async () => ({
      status: "modified",
      value: await loader(),
    }));
  }

  /**
   * Like `read`, but the loader receives the validator of the held snapshot
   * and may answer "not modified", which keeps (and re-arms) that snapshot.
   */
  readConditional<T>(
    key: string,
    loader: (etag: string | undefined) => Promise<ConditionalRead<T>>,
  ): Promise<T> {
    const now = Date.now();
    const existing = this.entries.get(key) as CacheEntry<T> | undefined;
    if (existing?.value !== undefined && existing.expiresAt > now) {
      existing.touchedAt = now;
      return Promise.resolve(existing.value);
    }
    if (
      existing?.promise &&
      existing.promiseSequence > existing.invalidatedSequence &&
      now - (existing.startedAt ?? now) < this.inflightTimeoutMs
    )
      return existing.promise;

    const entry: CacheEntry<T> = existing ?? {
      valueSequence: 0,
      expiresAt: 0,
      promiseSequence: 0,
      touchedAt: now,
      invalidatedSequence: 0,
    };
    this.sequence += 1;
    const sequence = this.sequence;
    // A 304 confirms the snapshot whose validator was sent, not a later one.
    const baseline = entry.value;
    const baselineEtag = baseline === undefined ? undefined : entry.etag;
    const promise = loader(baselineEtag)
      .then((result) => {
        if (result.status === "not-modified" && baseline === undefined)
          throw new Error("Catalog answered not-modified without a snapshot");
        const value = result.status === "modified" ? result.value : baseline;
        const etag =
          result.status === "modified"
            ? (result.etag ?? undefined)
            : baselineEtag;
        if (value === undefined)
          throw new Error("Catalog answered not-modified without a snapshot");
        if (this.entries.get(key) !== entry) return value;
        // A stalled or pre-invalidation read must not overwrite a newer one.
        if (sequence > entry.valueSequence) {
          entry.value = value;
          entry.etag = etag;
          entry.valueSequence = sequence;
          entry.expiresAt =
            sequence > entry.invalidatedSequence ? Date.now() + this.ttlMs : 0;
          entry.touchedAt = Date.now();
        }
        if (entry.promise === promise) entry.promise = undefined;
        this.evictOverflow();
        return value;
      })
      .catch((error: unknown) => {
        if (this.entries.get(key) !== entry) throw error;
        if (entry.promise === promise) entry.promise = undefined;
        if (entry.value === undefined && !entry.promise)
          this.entries.delete(key);
        throw error;
      });
    entry.promise = promise;
    entry.promiseSequence = sequence;
    entry.startedAt = now;
    entry.touchedAt = now;
    this.entries.set(key, entry);
    return promise;
  }

  /** Fresh (unexpired) snapshots whose key starts with `prefix`, by key. */
  freshMatching(prefix: string): [string, unknown][] {
    const now = Date.now();
    const found: [string, unknown][] = [];
    for (const [key, entry] of this.entries)
      if (
        key.startsWith(prefix) &&
        entry.value !== undefined &&
        entry.expiresAt > now
      )
        found.push([key, entry.value]);
    return found;
  }

  /** Snapshots (fresh or stale) whose key starts with `prefix`. */
  peekMatching(prefix: string): unknown[] {
    return this.peekMatchingEntries(prefix).map(([, value]) => value);
  }

  /** Snapshots (fresh or stale) whose key starts with `prefix`, by key. */
  peekMatchingEntries(prefix: string): [string, unknown][] {
    const found: [string, unknown][] = [];
    for (const [key, entry] of this.entries)
      if (key.startsWith(prefix) && entry.value !== undefined)
        found.push([key, entry.value]);
    return found;
  }

  /**
   * Snapshots (fresh or stale) whose key starts with `prefix`, with the
   * request sequence that produced each, so callers can tell the newest.
   */
  peekMatchingSequenced(
    prefix: string,
  ): { key: string; value: unknown; sequence: number }[] {
    const found: { key: string; value: unknown; sequence: number }[] = [];
    for (const [key, entry] of this.entries)
      if (key.startsWith(prefix) && entry.value !== undefined)
        found.push({ key, value: entry.value, sequence: entry.valueSequence });
    return found;
  }

  /**
   * Reads in flight under `prefix` that an invalidation has not outdated
   * and that have not stalled, so a narrower read can share a wider one.
   */
  inflightMatching(prefix: string): [string, Promise<unknown>][] {
    const now = Date.now();
    const found: [string, Promise<unknown>][] = [];
    for (const [key, entry] of this.entries)
      if (
        key.startsWith(prefix) &&
        entry.promise &&
        entry.promiseSequence > entry.invalidatedSequence &&
        now - (entry.startedAt ?? now) < this.inflightTimeoutMs
      )
        found.push([key, entry.promise]);
    return found;
  }

  /**
   * Mark matching snapshots stale. Their last value stays readable through
   * `peek`; the next `read` fetches again (conditionally, when the snapshot
   * has a validator) and ignores reads already in flight.
   */
  invalidate(prefix?: string, options: { notifyAfterMs?: number } = {}): void {
    this.invalidations.set(
      prefix ?? "",
      (this.invalidations.get(prefix ?? "") ?? 0) + 1,
    );
    for (const [key, entry] of this.entries) {
      if (prefix && !key.startsWith(prefix)) continue;
      entry.expiresAt = 0;
      entry.invalidatedSequence = this.sequence;
    }
    if (options.notifyAfterMs && options.notifyAfterMs > 0)
      this.notifyInvalidationLater(options.notifyAfterMs);
    else this.notifyInvalidation();
  }

  /**
   * Re-read one snapshot now, without notifying other consumers (polling a
   * surface that waits for the server to finish preparing it).
   */
  refresh<T>(key: string, loader: () => Promise<T>): Promise<T> {
    this.expire(key);
    return this.read(key, loader);
  }

  /** Conditional form of `refresh`: an unchanged snapshot costs a 304. */
  refreshConditional<T>(
    key: string,
    loader: (etag: string | undefined) => Promise<ConditionalRead<T>>,
  ): Promise<T> {
    this.expire(key);
    return this.readConditional(key, loader);
  }

  /** Drop every snapshot, for example when the signed-in principal changes. */
  clear(): void {
    this.invalidations.set("", (this.invalidations.get("") ?? 0) + 1);
    this.entries.clear();
    this.notifyInvalidation();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  /**
   * Revision of the snapshots under `prefix`: it only changes when an
   * invalidation overlaps that prefix (or clears everything), so consumers of
   * one scope do not reload for another scope's changes.
   */
  getRevision = (prefix?: string): number => {
    if (!prefix) return this.revision;
    let total = 0;
    for (const [invalidated, count] of this.invalidations)
      if (
        invalidated === "" ||
        invalidated.startsWith(prefix) ||
        prefix.startsWith(invalidated)
      )
        total += count;
    return total;
  };

  private expire(key: string): void {
    const entry = this.entries.get(key);
    if (entry) {
      entry.expiresAt = 0;
      entry.invalidatedSequence = this.sequence;
    }
  }

  /** Notify once after `delayMs`; invalidations meanwhile share that call. */
  private notifyInvalidationLater(delayMs: number): void {
    if (this.pendingNotify !== undefined) return;
    this.pendingNotify = setTimeout(() => {
      this.pendingNotify = undefined;
      this.notifyInvalidation();
    }, delayMs);
  }

  private notifyInvalidation(): void {
    this.revision += 1;
    this.listeners.forEach((listener) => {
      listener();
    });
  }

  private evictOverflow(): void {
    if (this.entries.size <= this.maxEntries) return;
    const candidates = [...this.entries.entries()]
      .filter(([, entry]) => !entry.promise)
      .sort((left, right) => left[1].touchedAt - right[1].touchedAt);
    for (const [key] of candidates.slice(
      0,
      Math.max(0, this.entries.size - this.maxEntries),
    )) {
      this.entries.delete(key);
    }
  }
}

export const catalogReadCache = new CatalogReadCache();
