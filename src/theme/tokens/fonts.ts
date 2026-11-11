// src/theme/tokens/fonts.ts

import { TextStyle } from "react-native";

export const fontFamilies = {
  regular: "System",
  medium: "System",
  semiBold: "System",
  bold: "System",
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
};

export const fontWeights: Record<string, TextStyle["fontWeight"]> = {
  normal: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
  extraBold: "800",
};

export const lineHeights = {
  xs: 16,
  sm: 20,
  base: 24,
  lg: 28,
  xl: 28,
  "2xl": 32,
  "3xl": 36,
  "4xl": 40,
};
