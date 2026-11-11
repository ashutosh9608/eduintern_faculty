// app/(app)/_layout.tsx

import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { FacultyBottomNav } from "../../src/feature/faculty/components/FacultyBottomNav";

export default function AppLayout() {
  return (
    <View style={styles.container}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="classes/index" />
        <Stack.Screen name="classes/[id]" />
        <Stack.Screen name="doubts" />
        <Stack.Screen name="materials" />
        <Stack.Screen name="profile" />
      </Stack>
      <FacultyBottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
