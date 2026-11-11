// src/theme/types.ts

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  secondary: string;
  accent: string;

  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  bgCard: string;
  bgInput: string;

  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textMuted: string;
  textOnAccent: string;

  borderPrimary: string;
  borderSecondary: string;

  success: string;
  successBg: string;
  successText: string;

  warning: string;
  warningBg: string;
  warningText: string;

  danger: string;
  dangerBg: string;
  dangerText: string;

  liveBadgeBg: string;
  liveBadgeText: string;
}

export interface AppTheme {
  colors: ThemeColors;
}
