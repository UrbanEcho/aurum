import { Logger } from "@/utils/logger.ts";

/** Observe work started from a synchronous UI or platform callback. */
export const reportPromise = (
  promise: Promise<unknown>,
  operation: string,
): void => {
  promise.catch((error: unknown) => {
    Logger.error(`${operation} failed`, error);
  });
};
