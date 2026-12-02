import { useEffect, useState } from "react";

/**
 * `active`, but only once it has stayed true for `delayMs`. A fast load never
 * flashes a placeholder; turning `active` off hides it at once.
 */
export const useDelayedFlag = (active: boolean, delayMs: number): boolean => {
  const [shown, setShown] = useState(active && delayMs <= 0);
  useEffect(() => {
    if (!active) {
      setShown(false);
      return undefined;
    }
    if (delayMs <= 0) {
      setShown(true);
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setShown(true);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [active, delayMs]);
  return active && shown;
};
