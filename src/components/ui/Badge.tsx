// src/components/ui/Badge.tsx

import React from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";
import { useTheme } from "../../hooks/useTheme";

interface BadgeProps {
  label: string;
  variant?: "primary" | "success" | "warning" | "danger" | "neutral" | "live";
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Badge({
  label,
  variant = "primary",
  icon,
  style,
  textStyle,
}: BadgeProps) {
  const { colors } = useTheme();

  const getVariantStyles = (): { badge: ViewStyle; text: TextStyle } => {
    switch (variant) {
      case "live":
        return {
          badge: {
            backgroundColor: colors.liveBadgeBg,
          },
          text: {
            color: colors.liveBadgeText,
            fontWeight: "700",
          },
        };
      case "success":
        return {
          badge: {
            backgroundColor: colors.successBg,
          },
          text: {
            color: colors.successText,
          },
        };
      case "warning":
        return {
          badge: {
            backgroundColor: colors.warningBg,
          },
          text: {
            color: colors.warningText,
          },
        };
      case "danger":
        return {
          badge: {
            backgroundColor: colors.dangerBg,
          },
          text: {
            color: colors.dangerText,
          },
        };
      case "neutral":
        return {
          badge: {
            backgroundColor: colors.bgTertiary,
          },
          text: {
            color: colors.textSecondary,
          },
        };
      default:
        return {
          badge: {
            backgroundColor: colors.primary + "15",
          },
          text: {
            color: colors.primary,
          },
        };
    }
  };

  const vStyles = getVariantStyles();

  return (
    <View style={[styles.badge, vStyles.badge, style]}>
      {icon}
      <Text style={[styles.text, vStyles.text, textStyle]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
  },
});
