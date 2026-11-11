// src/feature/faculty/components/FacultyVideoCard.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import {
  Pencil,
  Radio,
  Trash2,
  Eye,
  Video as VideoIcon,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Video } from "../types/classes";

interface FacultyVideoCardProps {
  video: Video;
  onEdit: (video: Video) => void;
  onToggleLive: (video: Video) => void;
  onDelete: (id: string) => void;
  onViewDetails: (video: Video) => void;
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/)([^&\n?#]+)/,
    /youtube\.com\/live\/([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1] && match[1].length === 11) {
      return match[1];
    }
  }

  const fallback = url.match(/[a-zA-Z0-9_-]{11}/);
  return fallback ? fallback[0] : null;
}

export function FacultyVideoCard({
  video,
  onEdit,
  onToggleLive,
  onDelete,
  onViewDetails,
}: FacultyVideoCardProps) {
  const { colors } = useTheme();
  const youtubeId = extractYouTubeId(video.youtubeUrl);
  const thumbnailUrl = youtubeId
    ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
    : null;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.bgCard,
          borderColor: colors.borderPrimary,
        },
      ]}
    >
      {/* THUMBNAIL CONTAINER */}
      <TouchableOpacity
        style={styles.thumbnailContainer}
        activeOpacity={0.9}
        onPress={() => onViewDetails(video)}
      >
        {thumbnailUrl ? (
          <Image
            source={{ uri: thumbnailUrl }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.placeholderThumbnail, { backgroundColor: "#0F172A" }]}>
            <VideoIcon size={32} color="#64748B" />
            <Text style={styles.placeholderText}>No Thumbnail</Text>
          </View>
        )}

        {video.isLive && (
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        )}

        {video.topic && (
          <View style={styles.topicBadge}>
            <Text style={styles.topicText}>{video.topic}</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* CONTENT */}
      <View style={styles.content}>
        <Text
          style={[styles.title, { color: colors.textPrimary }]}
          numberOfLines={2}
        >
          {video.title}
        </Text>

        {video.description ? (
          <Text
            style={[styles.description, { color: colors.textTertiary }]}
            numberOfLines={2}
          >
            {video.description}
          </Text>
        ) : null}
      </View>

      {/* ACTIONS ROW */}
      <View
        style={[
          styles.actionsRow,
          {
            borderTopColor: colors.borderPrimary,
            backgroundColor: colors.bgSecondary,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onEdit(video)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Pencil size={17} color={colors.primary} />
          <Text style={[styles.actionText, { color: colors.primary }]}>
            Edit
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onToggleLive(video)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Radio
            size={17}
            color={video.isLive ? colors.danger : colors.textMuted}
          />
          <Text
            style={[
              styles.actionText,
              { color: video.isLive ? colors.danger : colors.textSecondary },
            ]}
          >
            {video.isLive ? "End Live" : "Go Live"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onDelete(video._id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Trash2 size={17} color={colors.danger} />
          <Text style={[styles.actionText, { color: colors.danger }]}>
            Delete
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.viewBtn]}
          onPress={() => onViewDetails(video)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Eye size={17} color="#10B981" />
          <Text style={[styles.actionText, { color: "#10B981" }]}>
            Details
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  thumbnailContainer: {
    width: "100%",
    height: 190,
    backgroundColor: "#000",
    position: "relative",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  placeholderThumbnail: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  placeholderText: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "500",
  },
  liveBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EF4444",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FFFFFF",
  },
  liveText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  topicBadge: {
    position: "absolute",
    bottom: 12,
    left: 12,
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  topicText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderTopWidth: 1,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  viewBtn: {
    borderRadius: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export default FacultyVideoCard;

