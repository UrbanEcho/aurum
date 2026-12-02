import { useMemo } from "react";
import { useLocation } from "react-router-dom";

const blacklistPages = [
  "/login",
  "/forgot-password",
  "/new-password",
  "/verify-email",
  "/accept-invitation",
  "/accept-invitation-link",
  "/setup",
  "/request-access",
];

export default function useShowMiddleNav() {
  const path = useLocation().pathname;
  const isBlacklisted = useMemo(() => {
    return blacklistPages.includes(path);
  }, [path]);

  return !isBlacklisted;
}
