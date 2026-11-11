// src/theme/themes/light.ts

import { createTheme } from "../createTheme";
import { palette } from "../tokens/colors";

export const lightTheme = createTheme({
  primary: palette.primary,
  primaryDark: palette.primaryDark,
  secondary: palette.gray100,
  accent: palette.primary,

  bgPrimary: "#F8FAFC",
  bgSecondary: "#F1F5F9",
  bgTertiary: "#E2E8F0",
  bgCard: "#FFFFFF",
  bgInput: "#FFFFFF",

  textPrimary: "#0F172A",
  textSecondary: "#334155",
  textTertiary: "#64748B",
  textMuted: "#94A3B8",
  textOnAccent: "#FFFFFF",

  borderPrimary: "#E2E8F0",
  borderSecondary: "#CBD5E1",

  success: palette.success,
  successBg: "#ECFDF5",
  successText: "#065F46",

  warning: palette.warning,
  warningBg: "#FFFBEB",
  warningText: "#92400E",

  danger: palette.error,
  dangerBg: "#FEF2F2",
  dangerText: "#991B1B",

  liveBadgeBg: "#EF4444",
  liveBadgeText: "#FFFFFF",
});
