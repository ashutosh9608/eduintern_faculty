// app/_layout.tsx

import React from "react";
import { Stack } from "expo-router";
import { Provider as ReduxProvider } from "react-redux";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { store } from "../src/lib/store/store";
import { ThemeProvider } from "../src/context/ThemeContext";
import { FeedbackProvider } from "../src/context/FeedbackContext";
import AuthProvider from "../src/feature/auth/hook/AuthProvider";
import { ErrorBoundary } from "../src/components/ui/ErrorBoundary";
import { useTheme } from "../src/hooks/useTheme";

function RootNavigation() {
  const { isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <ReduxProvider store={store}>
        <SafeAreaProvider>
          <ThemeProvider>
            <FeedbackProvider>
              <AuthProvider>
                <RootNavigation />
              </AuthProvider>
            </FeedbackProvider>
          </ThemeProvider>
        </SafeAreaProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
}
