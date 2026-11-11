// src/feature/faculty/components/FacultyStatCard.tsx

import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "../../../hooks/useTheme";

interface FacultyStatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  iconBgColor?: string;
  style?: ViewStyle;
}

export function FacultyStatCard({
  title,
  value,
  icon,
  iconBgColor,
  style,
}: FacultyStatCardProps) {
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
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textTertiary }]}>
          {title}
        </Text>
        <Text style={[styles.value, { color: colors.textPrimary }]}>
          {value}
        </Text>
      </View>

      <View
        style={[
          styles.iconWrapper,
          {
            backgroundColor: iconBgColor || colors.primary + "15",
          },
        ]}
      >
        {icon}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 140,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  value: {
    fontSize: 22,
    fontWeight: "800",
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default FacultyStatCard;

