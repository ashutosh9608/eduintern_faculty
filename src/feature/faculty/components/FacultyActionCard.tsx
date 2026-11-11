// src/feature/faculty/components/FacultyActionCard.tsx

import React from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ChevronRight } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";

interface FacultyActionCardProps {
  title: string;
  desc: string;
  icon?: React.ReactNode;
  onPress: () => void;
}

export function FacultyActionCard({
  title,
  desc,
  icon,
  onPress,
}: FacultyActionCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: colors.bgCard,
          borderColor: colors.borderPrimary,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.leftRow}>
        {icon && (
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.primary + "12" },
            ]}
          >
            {icon}
          </View>
        )}
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {title}
          </Text>
          <Text style={[styles.desc, { color: colors.textTertiary }]}>
            {desc}
          </Text>
        </View>
      </View>

      <ChevronRight size={20} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 14,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  desc: {
    fontSize: 13,
  },
});

export default FacultyActionCard;

