import type { MateriaSchema } from "types/urbanecho/api/materia-schemas";

/**
 * RFC 9457 problem details: the error body of every non-2xx Materia and
 * Athanor response.
 *
 * Wire shape (`application/problem+json`):
 * `{ type, title, status, detail?, instance?, problems?: [{ code, field, message }] }`
 * plus optional extension members such as `code`, `suggestion` or
 * `retryAfter`. `type` is `https://urbanecho.io/problems/<slug>`.
 *
 * Every HTTP client in Magnum turns a failed response into a
 * {@link ProblemError} through {@link parseProblemResponse}; nothing reads
 * error bodies by hand.
 */

export const PROBLEM_CONTENT_TYPE = "application/problem+json";
export const PROBLEM_TYPE_PREFIX = "https://urbanecho.io/problems/";
/** RFC 9457 default type: the status code says everything there is to say. */
export const ABOUT_BLANK = "about:blank";

/** One machine-readable reason a request was rejected. */
export type ProblemField = Readonly<MateriaSchema<"ProblemDetail">>;

/** A parsed problem document; unknown members are kept as extensions. */
export type ProblemDocument = Readonly<
  Pick<MateriaSchema<"Problem">, "type" | "title" | "status"> &
    Partial<Pick<MateriaSchema<"Problem">, "detail" | "instance">>
> & {
  readonly problems?: readonly ProblemField[];
  readonly [extension: string]: unknown;
};

/** Status-derived messages for problems that carry no usable detail. */
const STATUS_MESSAGES: Readonly<Record<number, string>> = {
  400: "The request was not accepted. Check the details and try again.",
  401: "Your session has expired. Sign in again.",
  402: "There are not enough credits for this action.",
  403: "You do not have permission to do this.",
  404: "This item is no longer available.",
  409: "This item changed in the meantime. Refresh and try again.",
  412: "This item changed in the meantime. Refresh and try again.",
  413: "This request is too large.",
  429: "Too many requests right now.",
  503: "The service is busy right now.",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const nonEmpty = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

const isProblemField = (value: unknown): value is ProblemField =>
  isRecord(value) &&
  typeof value.code === "string" &&
  typeof value.field === "string" &&
  typeof value.message === "string";

/** True for a body that follows the problem-details contract. */
export const isProblemDocument = (value: unknown): value is ProblemDocument =>
  isRecord(value) &&
  typeof value.type === "string" &&
  typeof value.title === "string" &&
  typeof value.status === "number" &&
  (value.detail === undefined || typeof value.detail === "string") &&
  (value.instance === undefined || typeof value.instance === "string") &&
  (value.problems === undefined ||
    (Array.isArray(value.problems) && value.problems.every(isProblemField)));

/** Parses `Retry-After` (delta seconds or HTTP date) into milliseconds. */
export const parseRetryAfter = (
  value: string | null | undefined,
  now: number = Date.now(),
): number | undefined => {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d+(?:\.\d+)?$/.test(trimmed))
    return Math.round(Number(trimmed) * 1000);
  const date = Date.parse(trimmed);
  return Number.isNaN(date) ? undefined : Math.max(0, date - now);
};

export interface ProblemErrorOptions {
  /** Message used when the problem carries no `detail` or field problems. */
  readonly fallback?: string;
  /** Delay from the `Retry-After` header, in milliseconds. */
  readonly retryAfterMs?: number;
  /**
   * The reason a body that is not a problem document gives, for routes that
   * answer a refusal with their own record (a materialization outcome).
   */
  readonly describe?: (body: unknown) => string | undefined;
}

/**
 * A failed HTTP request described by a problem document. `message` is the
 * best human-readable text: `detail`, then the field problems, then the
 * caller's fallback, then `title`.
 */
export class ProblemError extends Error {
  readonly body: ProblemDocument;
  readonly retryAfterMs: number | undefined;

  constructor(body: ProblemDocument, options: ProblemErrorOptions = {}) {
    super(
      nonEmpty(body.detail) ??
        fieldMessages(body.problems) ??
        nonEmpty(options.fallback) ??
        nonEmpty(body.title) ??
        `HTTP ${String(body.status)}`,
    );
    this.name = "ProblemError";
    this.body = body;
    this.retryAfterMs = options.retryAfterMs;
  }

  get status(): number {
    return this.body.status;
  }

  get type(): string {
    return this.body.type;
  }

  get title(): string {
    return this.body.title;
  }

  get detail(): string | undefined {
    return this.body.detail;
  }

  get instance(): string | undefined {
    return this.body.instance;
  }

  get problems(): readonly ProblemField[] {
    return this.body.problems ?? [];
  }

  /** The `<slug>` of an Urban Echo problem type, or null for other types. */
  get slug(): string | null {
    return this.body.type.startsWith(PROBLEM_TYPE_PREFIX)
      ? this.body.type.slice(PROBLEM_TYPE_PREFIX.length)
      : null;
  }

  /** Support reference of a server fault (the `reference` member), if sent. */
  get reference(): string | null {
    return this.extension("reference");
  }

  /** The string extension member `code`, when the server sent one. */
  get code(): string | null {
    return this.extension("code");
  }

  /** A string extension member, or null when absent or not a string. */
  extension(name: string): string | null {
    const value = this.body[name];
    return typeof value === "string" ? value : null;
  }
}

function fieldMessages(
  problems: readonly ProblemField[] | undefined,
): string | undefined {
  const messages = (problems ?? [])
    .map((problem) => problem.message.trim())
    .filter(Boolean);
  return messages.length ? messages.join(" ") : undefined;
}

/**
 * User-facing text for a failure: the problem's message plus its support
 * reference, so the person can quote it. Other errors keep their message.
 */
export const describeFailure = (error: unknown, fallback: string): string => {
  if (isProblemError(error)) {
    return error.reference
      ? `${error.message} (Reference ${error.reference})`
      : error.message;
  }
  return error instanceof Error && error.message ? error.message : fallback;
};

export const isProblemError = (error: unknown): error is ProblemError =>
  error instanceof ProblemError;

/** True when `error` is a problem with one of `statuses`. */
export const hasProblemStatus = (
  error: unknown,
  ...statuses: readonly number[]
): error is ProblemError =>
  isProblemError(error) && statuses.includes(error.status);

/** True when `error` is a problem of type `https://urbanecho.io/problems/<slug>`. */
export const hasProblemType = (
  error: unknown,
  slug: string,
): error is ProblemError => isProblemError(error) && error.slug === slug;

interface ResponseHead {
  readonly status: number;
  readonly statusText: string;
  readonly headers: Pick<Headers, "get">;
}

/**
 * Builds the problem for a response whose body text is already read. A body
 * that is not a problem document (a proxy page, an empty body) becomes an
 * `about:blank` problem titled by the status text.
 */
export const problemFromText = (
  response: ResponseHead,
  text: string | null,
  options: Omit<ProblemErrorOptions, "retryAfterMs"> = {},
): ProblemError => {
  let parsed: unknown = null;
  if (text?.trim()) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }
  const described = isProblemDocument(parsed)
    ? undefined
    : nonEmpty(options.describe?.(parsed));
  const body: ProblemDocument = isProblemDocument(parsed)
    ? { ...parsed, status: response.status }
    : {
        type: ABOUT_BLANK,
        title: response.statusText || `HTTP ${String(response.status)}`,
        status: response.status,
        ...(described ? { detail: described } : {}),
      };
  const retryAfterMember = body.retryAfter;
  return new ProblemError(body, {
    fallback: options.fallback,
    retryAfterMs:
      parseRetryAfter(response.headers.get("Retry-After")) ??
      (typeof retryAfterMember === "number" && retryAfterMember >= 0
        ? Math.round(retryAfterMember * 1000)
        : undefined),
  });
};

/**
 * Reads a failed response into a {@link ProblemError}. The response status
 * is authoritative over the body's advisory `status` member.
 */
export const parseProblemResponse = async (
  response: Response,
  options: Omit<ProblemErrorOptions, "retryAfterMs"> = {},
): Promise<ProblemError> => {
  const text = response.bodyUsed
    ? null
    : await response.text().catch(() => null);
  return problemFromText(response, text, options);
};

/** Reads a failed response and throws it as a {@link ProblemError}. */
export const throwProblem = async (
  response: Response,
  options: Omit<ProblemErrorOptions, "retryAfterMs"> = {},
): Promise<never> => {
  throw await parseProblemResponse(response, options);
};

const retryHint = (retryAfterMs: number): string => {
  const seconds = Math.max(1, Math.ceil(retryAfterMs / 1000));
  return seconds < 120
    ? `Try again in ${String(seconds)} second${seconds === 1 ? "" : "s"}.`
    : `Try again in ${String(Math.ceil(seconds / 60))} minutes.`;
};

const RETRYABLE_STATUSES = new Set([429, 503]);

/**
 * User-facing text for any thrown value. Problems use their `detail` or
 * field problems, then a status-specific message, then `fallback`; 429 and
 * 503 say when to retry (from `Retry-After`). Other errors use their message.
 */
export const problemMessage = (error: unknown, fallback: string): string => {
  if (!isProblemError(error))
    return error instanceof Error && error.message.trim()
      ? error.message
      : fallback;
  const specific = nonEmpty(error.detail) ?? fieldMessages(error.problems);
  const generic = STATUS_MESSAGES[error.status];
  if (!RETRYABLE_STATUSES.has(error.status))
    return specific ?? generic ?? fallback;
  const base = specific ?? generic ?? fallback;
  if (error.retryAfterMs !== undefined)
    return `${base} ${retryHint(error.retryAfterMs)}`;
  return specific ? base : `${base} Try again shortly.`;
};
