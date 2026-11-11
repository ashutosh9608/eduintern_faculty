// src/feature/auth/hook/AuthContext.tsx

import { createContext } from "react";
import { CurrentUser, LoginRequest, LoginResponse } from "../types/auth.types";

export interface AuthContextType {
  currentUser: CurrentUser | null;
  loadingCurrentUser: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<LoginResponse>;
  isLoginLoading: boolean;
  loginError: any;
  logout: () => Promise<void>;
  isLogoutLoading: boolean;
  refetchUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loadingCurrentUser: true,
  isAuthenticated: false,
  login: async () => ({ success: false, message: "", code: "INVALID_CREDENTIALS" }),
  isLoginLoading: false,
  loginError: null,
  logout: async () => {},
  isLogoutLoading: false,
  refetchUser: async () => {},
});
