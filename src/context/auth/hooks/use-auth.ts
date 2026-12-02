import { useContext } from "react";

import { AuthContext } from "../context";
import type { IAuthContext } from "../types";

/**
 * Hook to access authentication context
 *
 * @returns Authentication context value
 * @throws Error if used outside AuthProvider
 */
const useAuth = (): IAuthContext => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};

export { useAuth };
