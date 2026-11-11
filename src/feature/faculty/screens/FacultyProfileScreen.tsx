// src/feature/faculty/screens/FacultyProfileScreen.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import {
  User,
  Mail,
  BookOpen,
  Phone,
  ShieldCheck,
  Moon,
  Sun,
  LogOut,
  CheckCircle,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { useGetCurrentFacultyQuery } from "../api/facultyApi";
import { FacultyHeader } from "../components/FacultyHeader";
import { Images } from "../../../constants/images";

export function FacultyProfileScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const { currentUser, logout, isLogoutLoading } = useAuth();
  const { data: facultyData } = useGetCurrentFacultyQuery();

  const profile = facultyData || currentUser;

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out of Faculty Portal?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: logout,
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <FacultyHeader />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* AVATAR HERO CARD */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View
            style={[
              styles.avatarCircle,
              { backgroundColor: colors.primary + "20" },
            ]}
          >
            <User size={44} color={colors.primary} />
          </View>

          <Text style={[styles.profileName, { color: colors.textPrimary }]}>
            {profile?.fullName || "Faculty Member"}
          </Text>

          <Text style={[styles.profileRole, { color: colors.primary }]}>
            Verified Instructor
          </Text>

          <View style={styles.statusBadge}>
            <CheckCircle size={14} color="#10B981" />
            <Text style={styles.statusText}>Active Account</Text>
          </View>
        </View>

        {/* DETAILS LIST */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Faculty Information
        </Text>

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.infoRow}>
            <View style={styles.infoIconWrapper}>
              <Mail size={18} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
                Email Address
              </Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                {profile?.email || "—"}
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.infoRow}>
            <View style={styles.infoIconWrapper}>
              <BookOpen size={18} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
                Assigned Topic / Domain
              </Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                {profile?.assignedTopic || "—"}
              </Text>
            </View>
          </View>

          {profile?.contactNumber ? (
            <>
              <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />
              <View style={styles.infoRow}>
                <View style={styles.infoIconWrapper}>
                  <Phone size={18} color={colors.primary} />
                </View>
                <View style={styles.infoTextContainer}>
                  <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
                    Contact Number
                  </Text>
                  <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                    {profile.contactNumber}
                  </Text>
                </View>
              </View>
            </>
          ) : null}

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.infoRow}>
            <View style={styles.infoIconWrapper}>
              <ShieldCheck size={18} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
                System Role
              </Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                FACULTY
              </Text>
            </View>
          </View>
        </View>

        {/* PREFERENCES SECTION */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: 24 }]}>
          Preferences & Controls
        </Text>

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.settingRow}
            onPress={toggleTheme}
            activeOpacity={0.7}
          >
            <View style={styles.infoIconWrapper}>
              {isDark ? (
                <Moon size={18} color="#F59E0B" />
              ) : (
                <Sun size={18} color="#F59E0B" />
              )}
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
                Appearance
              </Text>
              <Text style={[styles.settingDesc, { color: colors.textTertiary }]}>
                {isDark ? "Dark Theme" : "Light Theme"}
              </Text>
            </View>
            <View style={[styles.themeTag, { backgroundColor: colors.bgSecondary }]}>
              <Text style={[styles.themeTagText, { color: colors.textSecondary }]}>
                Switch
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: colors.danger }]}
          onPress={handleLogout}
          disabled={isLogoutLoading}
          activeOpacity={0.8}
        >
          <LogOut size={18} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>
            {isLogoutLoading ? "Logging Out..." : "Sign Out of Faculty Portal"}
          </Text>
        </TouchableOpacity>

        {/* BRAND FOOTER */}
        <View style={styles.brandFooter}>
          <Image
            source={Images.headerLogo}
            style={styles.footerLogo}
            resizeMode="contain"
          />
          <Text style={[styles.footerText, { color: colors.textTertiary }]}>
            EduIntern Faculty Management Platform
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90,
  },
  heroCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#10B98115",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    color: "#10B981",
    fontSize: 11,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  infoCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 6,
  },
  infoIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  settingDesc: {
    fontSize: 12,
  },
  themeTag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  themeTagText: {
    fontSize: 12,
    fontWeight: "600",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
    marginTop: 28,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "700",
  },
  brandFooter: {
    alignItems: "center",
    marginTop: 36,
    marginBottom: 12,
    gap: 6,
  },
  footerLogo: {
    width: 160,
    height: 42,
  },
  footerText: {
    fontSize: 11,
    fontWeight: "500",
  },
});

export default FacultyProfileScreen;

