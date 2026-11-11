// src/context/ThemeContext.tsx

import React, { createContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { type AppTheme, darkTheme, lightTheme } from "../theme";

interface ThemeContextType {
  theme: AppTheme;
  isDark: boolean;
  themeMode: "system" | "light" | "dark";
  toggleTheme: () => void;
  setThemeMode: (mode: "system" | "light" | "dark") => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  isDark: false,
  themeMode: "light",
  toggleTheme: () => {},
  setThemeMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<"system" | "light" | "dark">("light");

  useEffect(() => {
    (async () => {
      try {
        const savedMode = await AsyncStorage.getItem("faculty_theme_mode");
        if (savedMode === "light" || savedMode === "dark" || savedMode === "system") {
          setThemeModeState(savedMode);
        } else {
          setThemeModeState("light");
        }
      } catch {
        // ignore
      }
    })();
  }, []);

  const setThemeMode = async (mode: "system" | "light" | "dark") => {
    setThemeModeState(mode);
    try {
      await AsyncStorage.setItem("faculty_theme_mode", mode);
    } catch {
      // ignore
    }
  };

  const isDark =
    themeMode === "system" ? systemScheme === "dark" : themeMode === "dark";

  const theme = isDark ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setThemeMode(isDark ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark,
        themeMode,
        toggleTheme,
        setThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
