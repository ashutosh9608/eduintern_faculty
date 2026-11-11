// app/index.tsx

import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "../src/feature/auth/hook/useAuth";
import { useTheme } from "../src/hooks/useTheme";

export default function Index() {
  const { isAuthenticated, loadingCurrentUser } = useAuth();
  const { colors } = useTheme();

  if (loadingCurrentUser) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/(app)/dashboard" />;
  }

  return <Redirect href="/(auth)/login" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
