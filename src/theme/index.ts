// src/theme/index.ts

export * from "./tokens/colors";
export * from "./tokens/fonts";
export * from "./tokens/radii";
export * from "./tokens/shadows";
export * from "./tokens/spacing";

export { createTheme } from "./createTheme";
export { darkTheme } from "./themes/dark";
export { lightTheme } from "./themes/light";

export type { AppTheme, ThemeColors } from "./types";
