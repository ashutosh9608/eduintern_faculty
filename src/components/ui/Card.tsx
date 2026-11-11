// src/components/ui/Card.tsx

import React from "react";
import { View, StyleSheet, ViewStyle, ViewProps } from "react-native";
import { useTheme } from "../../hooks/useTheme";

interface CardProps extends ViewProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function Card({ children, style, ...props }: CardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.bgCard,
          borderColor: colors.borderPrimary,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
});
