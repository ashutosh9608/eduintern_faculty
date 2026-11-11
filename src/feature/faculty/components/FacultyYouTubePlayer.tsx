// src/feature/faculty/components/FacultyYouTubePlayer.tsx

import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  Platform,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { AlertCircle, Video as VideoIcon } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { extractYouTubeId } from "./FacultyVideoCard";

interface FacultyYouTubePlayerProps {
  youtubeUrl: string;
  height?: number;
  autoPlay?: boolean;
  onStateChange?: (state: string) => void;
  onError?: (error: string) => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const DEFAULT_HEIGHT = Math.round((SCREEN_WIDTH - 32) * (9 / 16));

export function FacultyYouTubePlayer({
  youtubeUrl,
  height = DEFAULT_HEIGHT,
  autoPlay = false,
  onStateChange,
  onError,
}: FacultyYouTubePlayerProps) {
  const { colors } = useTheme();
  const [playing, setPlaying] = useState(autoPlay);
  const [isReady, setIsReady] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);

  const videoId = useMemo(() => {
    return extractYouTubeId(youtubeUrl) || "";
  }, [youtubeUrl]);

  const handleStateChange = useCallback(
    (state: string) => {
      if (state === "ended") {
        setPlaying(false);
      }
      onStateChange?.(state);
    },
    [onStateChange]
  );

  const handleReady = useCallback(() => {
    setIsReady(true);
    if (autoPlay) {
      setPlaying(true);
    }
  }, [autoPlay]);

  const handleError = useCallback(
    (error: string) => {
      setPlayerError(error);
      onError?.(error);
    },
    [onError]
  );

  if (!videoId) {
    return (
      <View
        style={[
          styles.placeholderContainer,
          { height, backgroundColor: colors.bgCard, borderColor: colors.borderPrimary },
        ]}
      >
        <AlertCircle size={36} color={colors.danger} />
        <Text style={[styles.errorText, { color: colors.danger }]}>
          Invalid or Missing YouTube URL
        </Text>
        <Text style={[styles.subText, { color: colors.textTertiary }]}>
          Please update the class with a valid YouTube video or live stream link.
        </Text>
      </View>
    );
  }

  if (playerError) {
    return (
      <View
        style={[
          styles.placeholderContainer,
          { height, backgroundColor: colors.bgCard, borderColor: colors.borderPrimary },
        ]}
      >
        <VideoIcon size={36} color={colors.textMuted} />
        <Text style={[styles.errorText, { color: colors.textPrimary }]}>
          Unable to Play Video
        </Text>
        <Text style={[styles.subText, { color: colors.textTertiary }]}>
          {playerError === "UNPLAYABLE"
            ? "This video is unavailable or restricted by YouTube."
            : "An error occurred while loading the video."}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.playerContainer,
        { height, backgroundColor: "#000000" },
      ]}
    >
      {!isReady && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}

      <YoutubePlayer
        height={height}
        play={playing}
        videoId={videoId}
        onReady={handleReady}
        onChangeState={handleStateChange}
        onError={handleError}
        webViewProps={{
          allowsFullscreenVideo: true,
          androidLayerType: Platform.OS === "android" ? "hardware" : undefined,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  playerContainer: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  placeholderContainer: {
    width: "100%",
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 8,
  },
  errorText: {
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
  },
  subText: {
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    maxWidth: "80%",
  },
});

export default FacultyYouTubePlayer;
