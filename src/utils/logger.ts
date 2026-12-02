/**
 * Provider-neutral telemetry logger.
 *
 * Production can set `globalThis.__MAGNUM_ERROR_REPORTING_URL__` or an
 * `error-reporting-url` meta tag to any collector accepting JSON. Payloads are
 * bounded and recursively redacted before leaving Magnum.
 */

import { getEnvironment } from "@/utils/environment.ts";

type Severity = "error" | "warning" | "info";

interface ILoggerAttr {
  error: (msg: string, extra?: unknown) => void;
  warning: (msg: string, extra?: unknown) => void;
  warn: (msg: string, extra?: unknown) => void;
  info: (msg: string, extra?: unknown) => void;
}

const MAX_DEPTH = 5;
const MAX_ARRAY_ITEMS = 25;
const MAX_TEXT_LENGTH = 2_000;
const REDACTED = "[REDACTED]";
const SENSITIVE_KEY =
  /(?:authorization|cookie|token|secret|password|api.?key|prompt|upload.?url|signed.?url|email|phone)/i;
const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const BEARER = /\bBearer\s+[A-Za-z0-9._~+/=-]+/gi;
const URL_QUERY = /(https?:\/\/[^\s?#]+)[?#][^\s]*/gi;

const truncate = (value: string): string =>
  value.length > MAX_TEXT_LENGTH
    ? `${value.slice(0, MAX_TEXT_LENGTH)}…`
    : value;

const sanitizeText = (value: string): string =>
  truncate(
    value
      .replace(BEARER, REDACTED)
      .replace(EMAIL, REDACTED)
      .replace(URL_QUERY, "$1"),
  );

export const sanitizeTelemetry = (
  value: unknown,
  depth = 0,
  seen = new WeakSet(),
): unknown => {
  if (typeof value === "string") return sanitizeText(value);
  if (
    value === null ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return value;
  }
  if (value instanceof Error) {
    return {
      name: sanitizeText(value.name),
      message: sanitizeText(value.message),
      stack: value.stack ? sanitizeText(value.stack) : undefined,
    };
  }
  if (depth >= MAX_DEPTH) return "[TRUNCATED]";
  if (Array.isArray(value)) {
    return value
      .slice(0, MAX_ARRAY_ITEMS)
      .map((item) => sanitizeTelemetry(item, depth + 1, seen));
  }
  if (typeof value === "object") {
    if (seen.has(value)) return "[CIRCULAR]";
    seen.add(value);
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        SENSITIVE_KEY.test(key)
          ? REDACTED
          : sanitizeTelemetry(item, depth + 1, seen),
      ]),
    );
  }
  if (typeof value === "bigint") return String(value);
  if (typeof value === "symbol") return value.description ?? "[SYMBOL]";
  if (typeof value === "function") return value.name || "[FUNCTION]";
  return "[UNDEFINED]";
};

const reportingUrl = (): string | undefined => {
  const runtime = globalThis as unknown as {
    readonly __MAGNUM_ERROR_REPORTING_URL__?: unknown;
    readonly document?: {
      querySelector: (selector: string) => { readonly content?: string } | null;
    };
  };
  const configured = runtime.__MAGNUM_ERROR_REPORTING_URL__;
  const value =
    typeof configured === "string"
      ? configured
      : runtime.document?.querySelector('meta[name="error-reporting-url"]')
          ?.content;
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
};

const sendReport = (
  severity: Severity,
  msg: string,
  extra: unknown = {},
): void => {
  const payload = {
    severity,
    message: sanitizeText(msg),
    extra: sanitizeTelemetry(extra),
    component: "magnum",
    occurredAt: new Date().toISOString(),
  };
  if (getEnvironment() !== "production") {
    const method =
      severity === "error" ? "error" : severity === "warning" ? "warn" : "info";
    console[method](
      `[${severity.toUpperCase()}] ${payload.message}`,
      payload.extra,
    );
  }
  const endpoint = reportingUrl();
  if (!endpoint) return;
  void fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
  }).catch(() => {
    // Telemetry must never break the product path or recursively log itself.
  });
};

const logger: ILoggerAttr = {
  error: (message, extra) => {
    sendReport("error", message, extra);
  },
  info: (message, extra) => {
    sendReport("info", message, extra);
  },
  warning: (message, extra) => {
    sendReport("warning", message, extra);
  },
  warn: (message, extra) => {
    sendReport("warning", message, extra);
  },
};

export { logger as Logger };
