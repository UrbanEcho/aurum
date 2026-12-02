import { useEffect, useMemo, useState } from "react";

import { sessionClient, type IAuthUser } from "@/services/session-client";
import { getApiBaseUrl } from "@/services/auth-core";
import { bootstrapSession } from "@/services/me-api";
import { reportPromise } from "@/utils/promises";
import { AuthContext } from "./context";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<IAuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    reportPromise(
      bootstrapSession(getApiBaseUrl())
        .then((session) => {
          setUser(session?.user ?? null);
        })
        .finally(() => {
          setIsLoading(false);
        }),
      "Load authentication session",
    );
  }, []);

  useEffect(() => {
    return sessionClient.subscribe((session) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const value = useMemo(
    () => ({ user, setUser, isAuthenticated: user !== null, isLoading }),
    [user, isLoading],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
