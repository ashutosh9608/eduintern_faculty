// src/hooks/useTheme.ts

import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export function useTheme() {
  const context = useContext(ThemeContext);
  return {
    ...context.theme,
    isDark: context.isDark,
    themeMode: context.themeMode,
    toggleTheme: context.toggleTheme,
    setThemeMode: context.setThemeMode,
  };
}
