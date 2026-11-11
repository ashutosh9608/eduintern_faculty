// src/feature/faculty/screens/FacultyMaterialsScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { FolderOpen, Video as VideoIcon, ChevronRight, BookOpen } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFacultyVideos } from "../hooks/useFacultyVideos";
import { FacultyHeader } from "../components/FacultyHeader";
import { FacultyStudyMaterialPanel } from "../components/FacultyStudyMaterialPanel";
import { Video } from "../types/classes";

export function FacultyMaterialsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { videos, isLoading, isFetching, refetch } = useFacultyVideos();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <FacultyHeader
        showBack={Boolean(selectedVideo)}
        onBack={() => {
          if (selectedVideo) {
            setSelectedVideo(null);
          }
        }}
      />

      <View style={styles.screenHeader}>
        <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>
          {selectedVideo ? selectedVideo.title : "Study Materials 📁"}
        </Text>
        <Text style={[styles.screenSubtitle, { color: colors.textTertiary }]}>
          {selectedVideo
            ? "Upload documents & Drive links for this class"
            : "Select a class video to manage study materials and notes"}
        </Text>
      </View>

      {selectedVideo ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            style={[
              styles.changeClassBtn,
              { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary },
            ]}
            onPress={() => setSelectedVideo(null)}
          >
            <Text style={[styles.changeClassText, { color: colors.primary }]}>
              ← Select Another Class
            </Text>
          </TouchableOpacity>

          <FacultyStudyMaterialPanel videoId={selectedVideo._id} />
        </ScrollView>
      ) : (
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
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Select Class ({videos.length})
          </Text>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
                Loading classes...
              </Text>
            </View>
          ) : videos.length === 0 ? (
            <View
              style={[
                styles.emptyContainer,
                { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary },
              ]}
            >
              <FolderOpen size={40} color={colors.textMuted} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No Classes Found
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
                Create classes first to upload study notes and Drive resources.
              </Text>
            </View>
          ) : (
            videos.map((video) => (
              <TouchableOpacity
                key={video._id}
                style={[
                  styles.videoCard,
                  {
                    backgroundColor: colors.bgCard,
                    borderColor: colors.borderPrimary,
                  },
                ]}
                onPress={() => setSelectedVideo(video)}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.videoIconWrapper,
                    { backgroundColor: "#8B5CF615" },
                  ]}
                >
                  <VideoIcon size={22} color="#8B5CF6" />
                </View>

                <View style={styles.videoInfo}>
                  <Text
                    style={[styles.videoTitle, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {video.title}
                  </Text>
                  <View style={styles.badgeRow}>
                    <View
                      style={[
                        styles.topicBadge,
                        { backgroundColor: colors.primary + "12" },
                      ]}
                    >
                      <BookOpen size={11} color={colors.primary} />
                      <Text
                        style={[styles.topicBadgeText, { color: colors.primary }]}
                      >
                        {video.topic}
                      </Text>
                    </View>
                  </View>
                </View>

                <ChevronRight size={20} color={colors.textMuted} />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screenHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 4,
  },
  screenSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
  },
  emptyContainer: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 32,
    alignItems: "center",
    gap: 8,
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
  changeClassBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 16,
    alignSelf: "flex-start",
  },
  changeClassText: {
    fontSize: 13,
    fontWeight: "700",
  },
  videoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  videoIconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  topicBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 3,
  },
  topicBadgeText: {
    fontSize: 10,
    fontWeight: "600",
  },
});

export default FacultyMaterialsScreen;
