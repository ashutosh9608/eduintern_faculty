// src/feature/auth/hook/AuthProvider.tsx

import React, {
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { useRouter, useSegments } from "expo-router";
import {
  useLazyGetCurrentUserQuery,
  useLoginMutation,
  useLogoutMutation,
} from "../api/authApi";
import { baseApi } from "../../../lib/baseApi";
import { CurrentUser, LoginRequest, LoginResponse } from "../types/auth.types";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const segments = useSegments();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);

  const [
    loginMutation,
    { isLoading: isLoginLoading, error: loginError },
  ] = useLoginMutation();

  const [logoutMutation, { isLoading: isLogoutLoading }] = useLogoutMutation();

  const [fetchCurrentUser, { data, isLoading: loadingCurrentUser }] =
    useLazyGetCurrentUserQuery();

  const dispatch = useDispatch();

  /**
   * Restore session on mount
   */
  const restoreSession = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        setIsAuthenticated(false);
        setIsInitializing(false);
        return;
      }

      const response = await fetchCurrentUser().unwrap();
      if (response && (response.success || response.data || response.user)) {
        setIsAuthenticated(true);
      } else {
        throw new Error("Invalid session");
      }
    } catch (error) {
      console.log("Failed to restore session:", error);
      await AsyncStorage.removeItem("token");
      setIsAuthenticated(false);
    } finally {
      setIsInitializing(false);
    }
  }, [fetchCurrentUser]);

  /**
   * Login as Faculty
   */
  const login = useCallback(
    async (credentials: LoginRequest): Promise<LoginResponse> => {
      const loginResponse = await loginMutation({
        role: "FACULTY",
        ...credentials,
      }).unwrap();

      if (loginResponse && loginResponse.success && loginResponse.token) {
        await AsyncStorage.setItem("token", loginResponse.token);
        setIsAuthenticated(true);
        try {
          await fetchCurrentUser().unwrap();
        } catch (e) {
          console.log("Could not fetch user profile after login:", e);
        }
      }
      return loginResponse;
    },
    [loginMutation, fetchCurrentUser]
  );

  /**
   * Logout
   */
  const logout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch (e) {
      console.log("Logout error on server:", e);
    } finally {
      await AsyncStorage.removeItem("token");
      setIsAuthenticated(false);
      dispatch(baseApi.util.resetApiState());
      router.replace("/(auth)/login");
    }
  }, [logoutMutation, dispatch, router]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  /**
   * Protected Route Routing Guard
   */
  useEffect(() => {
    if (isInitializing) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      router.replace("/(app)/dashboard");
    }
  }, [isAuthenticated, isInitializing, segments, router]);

  const resolvedUser: CurrentUser | null = useMemo(() => {
    if (data?.data) return data.data;
    if (data?.user) return data.user;
    return null;
  }, [data]);

  const value = useMemo(
    () => ({
      currentUser: resolvedUser,
      loadingCurrentUser,
      isAuthenticated,
      login,
      isLoginLoading,
      loginError,
      logout,
      isLogoutLoading,
      refetchUser: restoreSession,
    }),
    [
      resolvedUser,
      loadingCurrentUser,
      isAuthenticated,
      login,
      isLoginLoading,
      loginError,
      logout,
      isLogoutLoading,
      restoreSession,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
