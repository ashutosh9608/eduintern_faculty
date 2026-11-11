// src/feature/faculty/components/FacultyHeader.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { Images } from "../../../constants/images";

interface FacultyHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export function FacultyHeader({
  showBack = false,
  onBack,
}: FacultyHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { currentUser } = useAuth();

  const handleBack = onBack || (() => router.back());

  const userInitial =
    currentUser?.fullName?.trim()?.charAt(0)?.toUpperCase() || "F";
  const firstName =
    currentUser?.fullName?.trim()?.split(" ")?.[0] || "Faculty";

  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: colors.bgCard,
          borderBottomColor: colors.borderPrimary,
          paddingTop: insets.top + 8,
        },
      ]}
    >
      <View style={styles.topRow}>
        {/* LEFT: LOGO (with optional back button if showBack) */}
        <View style={styles.leftContainer}>
          {showBack && (
            <TouchableOpacity
              style={[styles.backButton, { backgroundColor: colors.bgSecondary }]}
              onPress={handleBack}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel="Go Back"
            >
              <ArrowLeft size={20} color={colors.textPrimary} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/(app)/dashboard")}
          >
            <Image
              source={Images.headerLogo}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* RIGHT: LOGGED-IN USER'S PROFILE */}
        <TouchableOpacity
          style={[
            styles.profilePill,
            {
              backgroundColor: isDark ? colors.bgSecondary : colors.primary + "0D",
              borderColor: isDark ? colors.borderPrimary : colors.primary + "25",
            },
          ]}
          onPress={() => router.push("/(app)/profile")}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="User Profile"
        >
          <View
            style={[
              styles.avatarCircle,
              {
                backgroundColor: colors.primary,
              },
            ]}
          >
            {currentUser?.profileImage ? (
              <Image
                source={{ uri: currentUser.profileImage }}
                style={styles.avatarImage}
              />
            ) : (
              <Text style={styles.avatarInitial}>{userInitial}</Text>
            )}
          </View>

          <Text
            style={[
              styles.profileName,
              {
                color: colors.textPrimary,
              },
            ]}
            numberOfLines={1}
          >
            {firstName}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 48,
  },
  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 170,
    height: 48,
  },
  profilePill: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingLeft: 4,
    paddingRight: 12,
    borderRadius: 22,
    borderWidth: 1,
    gap: 8,
    maxWidth: 160,
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  avatarInitial: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  profileName: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
});

export default FacultyHeader;
