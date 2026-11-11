// src/feature/faculty/screens/FacultyVideoDetailScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  Play,
  MessageCircle,
  FolderOpen,
  Radio,
  BookOpen,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useGetVideoQuery } from "../api/facultyApi";
import { FacultyYouTubePlayer } from "../components/FacultyYouTubePlayer";
import { FacultyDoubtPanel } from "../components/FacultyDoubtPanel";
import { FacultyStudyMaterialPanel } from "../components/FacultyStudyMaterialPanel";
import { FacultyLiveChat } from "../components/FacultyLiveChat";
import { FacultyHeader } from "../components/FacultyHeader";

export function FacultyVideoDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();

  const [activeTab, setActiveTab] = useState<"player" | "doubts" | "materials">(
    "player"
  );

  const { data: video, isLoading, error } = useGetVideoQuery(id || "", {
    skip: !id,
  });

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <FacultyHeader showBack={true} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
            Loading video details...
          </Text>
        </View>
      </View>
    );
  }

  if (error || !video) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <FacultyHeader showBack={true} />
        <View style={styles.loadingContainer}>
          <Text style={[styles.errorTitle, { color: colors.danger }]}>
            Class Not Found
          </Text>
          <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
            Could not load the requested video class.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <FacultyHeader showBack={true} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* VIDEO TITLE & BADGES */}
        <View style={styles.videoHeaderSection}>
          <Text style={[styles.videoTitle, { color: colors.textPrimary }]}>
            {video.title}
          </Text>

          <View style={styles.badgeRow}>
            {video.topic && (
              <View
                style={[
                  styles.topicBadge,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <BookOpen size={13} color={colors.primary} />
                <Text style={[styles.topicBadgeText, { color: colors.primary }]}>
                  {video.topic}
                </Text>
              </View>
            )}

            {video.isLive && (
              <View style={styles.liveBadge}>
                <Radio size={12} color="#FFFFFF" />
                <Text style={styles.liveBadgeText}>LIVE NOW</Text>
              </View>
            )}
          </View>
        </View>

        {/* TABS SELECTOR */}
        <View
          style={[
            styles.tabsContainer,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.tabBtn,
              activeTab === "player" && [
                styles.activeTabBtn,
                { borderBottomColor: colors.primary },
              ],
            ]}
            onPress={() => setActiveTab("player")}
          >
            <Play
              size={16}
              color={
                activeTab === "player" ? colors.primary : colors.textTertiary
              }
            />
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === "player"
                      ? colors.primary
                      : colors.textSecondary,
                  fontWeight: activeTab === "player" ? "700" : "500",
                },
              ]}
            >
              Player
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabBtn,
              activeTab === "doubts" && [
                styles.activeTabBtn,
                { borderBottomColor: colors.primary },
              ],
            ]}
            onPress={() => setActiveTab("doubts")}
          >
            <MessageCircle
              size={16}
              color={
                activeTab === "doubts" ? colors.primary : colors.textTertiary
              }
            />
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === "doubts"
                      ? colors.primary
                      : colors.textSecondary,
                  fontWeight: activeTab === "doubts" ? "700" : "500",
                },
              ]}
            >
              Doubts
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabBtn,
              activeTab === "materials" && [
                styles.activeTabBtn,
                { borderBottomColor: colors.primary },
              ],
            ]}
            onPress={() => setActiveTab("materials")}
          >
            <FolderOpen
              size={16}
              color={
                activeTab === "materials" ? colors.primary : colors.textTertiary
              }
            />
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === "materials"
                      ? colors.primary
                      : colors.textSecondary,
                  fontWeight: activeTab === "materials" ? "700" : "500",
                },
              ]}
            >
              Materials
            </Text>
          </TouchableOpacity>
        </View>

        {/* TAB 1: PLAYER & DESCRIPTION & LIVE CHAT */}
        {activeTab === "player" && (
          <View style={styles.playerTabContent}>
            {/* EMBEDDED YOUTUBE PLAYER */}
            <FacultyYouTubePlayer
              youtubeUrl={video.youtubeUrl}
              height={videoHeight}
              autoPlay={false}
            />

            {/* LIVE CHAT IF SESSION IS LIVE */}
            {video.isLive && <FacultyLiveChat videoId={video._id} />}

            {/* DESCRIPTION CARD */}
            <View
              style={[
                styles.descCard,
                {
                  backgroundColor: colors.bgCard,
                  borderColor: colors.borderPrimary,
                },
              ]}
            >
              <Text style={[styles.descTitle, { color: colors.textPrimary }]}>
                Description
              </Text>
              <Text style={[styles.descText, { color: colors.textSecondary }]}>
                {video.description || "No description"}
              </Text>
            </View>
          </View>
        )}

        {/* TAB 2: DOUBTS PANEL */}
        {activeTab === "doubts" && <FacultyDoubtPanel videoId={video._id} />}

        {/* TAB 3: MATERIALS PANEL */}
        {activeTab === "materials" && (
          <FacultyStudyMaterialPanel videoId={video._id} />
        )}
      </ScrollView>
    </View>
  );
}

const { width } = Dimensions.get("window");
const videoHeight = (width - 32) * (9 / 16);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  loadingContainer: {
    paddingVertical: 80,
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  videoHeaderSection: {
    marginBottom: 16,
  },
  videoTitle: {
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 26,
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  topicBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  topicBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EF4444",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  liveBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  tabsContainer: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
    overflow: "hidden",
  },
  tabBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTabBtn: {
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 13,
  },
  playerTabContent: {
    gap: 16,
  },
  descCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  descTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
  },
  descText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default FacultyVideoDetailScreen;

