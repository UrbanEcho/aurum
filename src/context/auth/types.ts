import type { Dispatch, SetStateAction } from "react";
import type { IAuthUser } from "../../services/session-client";

export interface IAuthContext {
  user: IAuthUser | null;
  setUser: Dispatch<SetStateAction<IAuthUser | null>>;
  isAuthenticated: boolean;
  isLoading: boolean;
}
