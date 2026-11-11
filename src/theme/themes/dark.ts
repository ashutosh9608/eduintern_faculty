// src/theme/themes/dark.ts

import { createTheme } from "../createTheme";
import { palette } from "../tokens/colors";

export const darkTheme = createTheme({
  primary: "#3B82F6",
  primaryDark: "#2563EB",
  secondary: "#1E293B",
  accent: "#60A5FA",

  bgPrimary: "#0B0F19",
  bgSecondary: "#111827",
  bgTertiary: "#1F2937",
  bgCard: "#131C2E",
  bgInput: "#1E293B",

  textPrimary: "#F8FAFC",
  textSecondary: "#E2E8F0",
  textTertiary: "#94A3B8",
  textMuted: "#64748B",
  textOnAccent: "#FFFFFF",

  borderPrimary: "#1E293B",
  borderSecondary: "#334155",

  success: "#10B981",
  successBg: "#064E3B",
  successText: "#A7F3D0",

  warning: "#F59E0B",
  warningBg: "#78350F",
  warningText: "#FDE68A",

  danger: "#EF4444",
  dangerBg: "#7F1D1D",
  dangerText: "#FECACA",

  liveBadgeBg: "#EF4444",
  liveBadgeText: "#FFFFFF",
});
