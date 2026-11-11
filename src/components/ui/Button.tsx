// src/components/ui/Button.tsx

import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
} from "react-native";
import { useTheme } from "../../hooks/useTheme";

interface ButtonProps extends TouchableOpacityProps {
  title?: string;
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  title,
  children,
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  style,
  textStyle,
  disabled,
  ...props
}: ButtonProps) {
  const { colors } = useTheme();

  const getVariantStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (variant) {
      case "primary":
        return {
          button: {
            backgroundColor: colors.primary,
          },
          text: {
            color: colors.textOnAccent,
          },
        };
      case "secondary":
        return {
          button: {
            backgroundColor: colors.bgTertiary,
          },
          text: {
            color: colors.textPrimary,
          },
        };
      case "danger":
        return {
          button: {
            backgroundColor: colors.danger,
          },
          text: {
            color: "#FFFFFF",
          },
        };
      case "outline":
        return {
          button: {
            backgroundColor: "transparent",
            borderWidth: 1,
            borderColor: colors.borderPrimary,
          },
          text: {
            color: colors.textPrimary,
          },
        };
      case "ghost":
        return {
          button: {
            backgroundColor: "transparent",
          },
          text: {
            color: colors.primary,
          },
        };
    }
  };

  const getSizeStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (size) {
      case "sm":
        return {
          button: {
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 8,
          },
          text: {
            fontSize: 13,
          },
        };
      case "lg":
        return {
          button: {
            paddingVertical: 14,
            paddingHorizontal: 20,
            borderRadius: 14,
          },
          text: {
            fontSize: 16,
          },
        };
      default:
        return {
          button: {
            paddingVertical: 10,
            paddingHorizontal: 16,
            borderRadius: 10,
          },
          text: {
            fontSize: 14,
          },
        };
    }
  };

  const vStyles = getVariantStyles();
  const sStyles = getSizeStyles();

  return (
    <TouchableOpacity
      style={[
        styles.baseButton,
        vStyles.button,
        sStyles.button,
        disabled && styles.disabled,
        style,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={vStyles.text.color || colors.primary}
        />
      ) : (
        <>
          {icon}
          {title ? (
            <Text style={[styles.baseText, vStyles.text, sStyles.text, textStyle]}>
              {title}
            </Text>
          ) : (
            children
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  baseButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  baseText: {
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.5,
  },
});

export default Button;

