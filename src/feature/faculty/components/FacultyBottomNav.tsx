// src/feature/faculty/components/FacultyBottomNav.tsx

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname, useRouter } from "expo-router";
import {
  LayoutDashboard,
  Video,
  MessageCircle,
  BookOpen,
  User,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size: number; color: string }>;
  target: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    target: "/(app)/dashboard",
  },
  {
    id: "classes",
    label: "Classes",
    icon: Video,
    target: "/(app)/classes",
  },
  {
    id: "doubts",
    label: "Doubts",
    icon: MessageCircle,
    target: "/(app)/doubts",
  },
  {
    id: "materials",
    label: "Materials",
    icon: BookOpen,
    target: "/(app)/materials",
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    target: "/(app)/profile",
  },
];

export function FacultyBottomNav() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const { colors, isDark } = useTheme();

  // Hide bottom bar on full-screen video viewing or detail pages to maximize room for player and live chat
  const isVideoDetail =
    pathname.includes("/classes/") &&
    pathname !== "/(app)/classes" &&
    pathname !== "/classes";

  if (isVideoDetail) {
    return null;
  }

  const isCurrentRoute = (target: string) => {
    if (target.includes("dashboard")) {
      return pathname.includes("dashboard") || pathname === "/" || pathname === "/(app)";
    }
    if (target.includes("classes")) {
      return (
        (pathname.includes("classes") && !pathname.includes("/classes/")) ||
        pathname === "/(app)/classes"
      );
    }
    if (target.includes("doubts")) {
      return pathname.includes("doubts");
    }
    if (target.includes("materials")) {
      return pathname.includes("materials");
    }
    if (target.includes("profile")) {
      return pathname.includes("profile");
    }
    return pathname === target;
  };

  const handlePress = (target: string) => {
    if (!isCurrentRoute(target)) {
      router.push(target as any);
    }
  };

  return (
    <View
      style={[
        styles.barContainer,
        {
          backgroundColor: colors.bgCard,
          borderTopColor: colors.borderPrimary,
          paddingBottom: Math.max(insets.bottom, 10),
          shadowColor: isDark ? "#000000" : "#0F172A",
        },
      ]}
    >
      <View style={styles.contentRow}>
        {NAV_ITEMS.map((item) => {
          const active = isCurrentRoute(item.target);
          const Icon = item.icon;
          const activeColor = colors.primary;
          const inactiveColor = colors.textTertiary || "#94A3B8";

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.tabButton,
                active && {
                  backgroundColor: colors.primary + "10",
                },
              ]}
              onPress={() => handlePress(item.target)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item.label}
            >
              <View style={styles.iconContainer}>
                <Icon
                  size={21}
                  color={active ? activeColor : inactiveColor}
                />
              </View>
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: active ? activeColor : inactiveColor,
                    fontWeight: active ? "700" : "500",
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barContainer: {
    borderTopWidth: 1,
    paddingTop: 8,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  contentRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 14,
    marginHorizontal: 2,
  },
  iconContainer: {
    marginBottom: 3,
  },
  tabLabel: {
    fontSize: 11,
    letterSpacing: 0.2,
  },
});

export default FacultyBottomNav;
