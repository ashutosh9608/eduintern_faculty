// src/feature/faculty/screens/FacultyDoubtsScreen.tsx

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
import { HelpCircle, Video as VideoIcon, ChevronRight, BookOpen } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFacultyVideos } from "../hooks/useFacultyVideos";
import { FacultyHeader } from "../components/FacultyHeader";
import { FacultyDoubtPanel } from "../components/FacultyDoubtPanel";
import { Video } from "../types/classes";

export function FacultyDoubtsScreen() {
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
          {selectedVideo ? selectedVideo.title : "Student Doubts ❓"}
        </Text>
        <Text style={[styles.screenSubtitle, { color: colors.textTertiary }]}>
          {selectedVideo
            ? "Answer student questions for this class"
            : "Select a class video to view and resolve student doubts"}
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

          <FacultyDoubtPanel videoId={selectedVideo._id} />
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
              <HelpCircle size={40} color={colors.textMuted} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No Classes Found
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
                Create classes first to receive and answer student doubts.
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
                    { backgroundColor: colors.primary + "15" },
                  ]}
                >
                  <VideoIcon size={22} color={colors.primary} />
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
                    {video.isLive && (
                      <View style={styles.liveBadge}>
                        <Text style={styles.liveBadgeText}>LIVE</Text>
                      </View>
                    )}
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
  liveBadge: {
    backgroundColor: "#EF4444",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  liveBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
  },
});

export default FacultyDoubtsScreen;
