// src/feature/faculty/screens/FacultyDashboardScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Video,
  Radio,
  BookOpen,
  Clock,
  Layers,
  HelpCircle,
  FileText,
  User,
  X,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { useFacultyDashboard } from "../hooks/useFacultyDashboard";
import { FacultyHeader } from "../components/FacultyHeader";
import { FacultyStatCard } from "../components/FacultyStatCard";
import { FacultyActionCard } from "../components/FacultyActionCard";

export function FacultyDashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentUser } = useAuth();
  const { stats, isLoading, isFetching, refetch } = useFacultyDashboard();
  const [showStudentsModal, setShowStudentsModal] = useState(false);

  const totalVideos =
    (stats?.liveVideosCount ?? 0) + (stats?.recordedVideosCount ?? 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <FacultyHeader
        title={`Faculty Dashboard 👨‍🏫`}
        subtitle="Manage your classes, students, and curriculum"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            tintColor={colors.primary}
          />
        }
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
              Loading dashboard statistics...
            </Text>
          </View>
        ) : (
          <>
            {/* PAGE GREETING */}
            <View style={styles.greetingHeader}>
              <Text style={[styles.greetingTitle, { color: colors.textPrimary }]}>
                Welcome back, {currentUser?.fullName?.split(" ")[0] || "Faculty"}! 👨‍🏫
              </Text>
              <Text style={[styles.greetingSubtitle, { color: colors.textTertiary }]}>
                {currentUser?.assignedTopic
                  ? `${currentUser.assignedTopic} • `
                  : ""}
                Manage your classes and students
              </Text>
            </View>

            {/* STATS SECTION */}
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              Overview
            </Text>

            <View style={styles.statsGrid}>
              <View style={styles.statsRow}>
                <FacultyStatCard
                  title="Total Videos"
                  value={totalVideos}
                  icon={<Video size={22} color="#2563EB" />}
                  iconBgColor="#2563EB15"
                />
                <FacultyStatCard
                  title="Live Now"
                  value={stats?.liveVideosCount ?? 0}
                  icon={<Radio size={22} color="#EF4444" />}
                  iconBgColor="#EF444415"
                />
              </View>

              <View style={styles.statsRow}>
                <FacultyStatCard
                  title="Total Doubts"
                  value={stats?.totalDoubts ?? 0}
                  icon={<BookOpen size={22} color="#10B981" />}
                  iconBgColor="#10B98115"
                />
                <FacultyStatCard
                  title="Pending"
                  value={stats?.pendingDoubts ?? 0}
                  icon={<Clock size={22} color="#F59E0B" />}
                  iconBgColor="#F59E0B15"
                />
              </View>
            </View>

            {/* QUICK ACTIONS SECTION */}
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.textPrimary, marginTop: 24 },
              ]}
            >
              Actions
            </Text>

            <View style={styles.actionsContainer}>
              <FacultyActionCard
                title="Manage Videos"
                desc="Add / Edit / Delete videos"
                icon={<Layers size={22} color={colors.primary} />}
                onPress={() => router.push("/(app)/classes")}
              />

              <FacultyActionCard
                title="Doubts"
                desc="Answer student questions"
                icon={<HelpCircle size={22} color="#10B981" />}
                onPress={() => router.push("/(app)/doubts")}
              />

              <FacultyActionCard
                title="Materials"
                desc="Upload files"
                icon={<FileText size={22} color="#8B5CF6" />}
                onPress={() => router.push("/(app)/materials")}
              />

              <FacultyActionCard
                title="Students"
                desc="View enrolled students"
                icon={<User size={22} color="#F59E0B" />}
                onPress={() => setShowStudentsModal(true)}
              />
            </View>
          </>
        )}
      </ScrollView>

      {/* ENROLLED STUDENTS OVERVIEW MODAL */}
      <Modal
        visible={showStudentsModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowStudentsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: colors.bgCard,
                borderColor: colors.borderPrimary,
              },
            ]}
          >
            <View style={styles.modalHeaderRow}>
              <View style={styles.modalTitleRow}>
                <User size={20} color={colors.primary} />
                <Text
                  style={[styles.modalTitle, { color: colors.textPrimary }]}
                >
                  Enrolled Students
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowStudentsModal(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View
              style={[
                styles.domainBanner,
                { backgroundColor: colors.primary + "12" },
              ]}
            >
              <Text style={[styles.domainLabel, { color: colors.primary }]}>
                ASSIGNED DOMAIN / TOPIC
              </Text>
              <Text
                style={[styles.domainValue, { color: colors.textPrimary }]}
              >
                {currentUser?.assignedTopic || "All Active Domains"}
              </Text>
            </View>

            <View style={styles.studentInfoBox}>
              <Text
                style={[styles.studentInfoText, { color: colors.textSecondary }]}
              >
                Students enrolled in{" "}
                <Text style={{ fontWeight: "700", color: colors.textPrimary }}>
                  {currentUser?.assignedTopic || "your curriculum"}
                </Text>{" "}
                have direct access to your published video lectures, live stream sessions, and study materials.
              </Text>

              <Text
                style={[
                  styles.studentSubText,
                  { color: colors.textTertiary, marginTop: 12 },
                ]}
              >
                Student doubts and questions submitted during your lectures appear under the Doubts tab for you to answer and resolve.
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.closeModalBtn,
                { backgroundColor: colors.primary },
              ]}
              onPress={() => setShowStudentsModal(false)}
            >
              <Text style={styles.closeModalBtnText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  greetingHeader: {
    marginBottom: 18,
  },
  greetingTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 14,
  },
  statsGrid: {
    gap: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionsContainer: {
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  modalTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  domainBanner: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
  },
  domainLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  domainValue: {
    fontSize: 16,
    fontWeight: "700",
  },
  studentInfoBox: {
    marginBottom: 20,
  },
  studentInfoText: {
    fontSize: 14,
    lineHeight: 20,
  },
  studentSubText: {
    fontSize: 13,
    lineHeight: 18,
  },
  closeModalBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  closeModalBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});

export default FacultyDashboardScreen;

