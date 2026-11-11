// src/feature/faculty/screens/FacultyClassesScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Plus, Video as VideoIcon } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { useFeedback } from "../../../hooks/useFeedback";
import { useFacultyVideos } from "../hooks/useFacultyVideos";
import {
  useCreateVideoMutation,
  useDeleteVideoMutation,
  useUpdateVideoMutation,
} from "../api/facultyApi";
import { CreateVideoPayload, Video } from "../types/classes";
import { FacultyHeader } from "../components/FacultyHeader";
import { FacultyVideoCard } from "../components/FacultyVideoCard";
import { FacultyVideoFormModal } from "../components/FacultyVideoFormModal";
import { Button } from "../../../components/ui/Button";

export function FacultyClassesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentUser } = useAuth();
  const { showSuccess, showError } = useFeedback();

  const { videos, isLoading, isFetching, refetch } = useFacultyVideos();
  const [createVideo, { isLoading: creating }] = useCreateVideoMutation();
  const [updateVideo, { isLoading: updating }] = useUpdateVideoMutation();
  const [deleteVideo] = useDeleteVideoMutation();

  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);

  const openCreateModal = () => {
    setEditingVideo(null);
    setShowModal(true);
  };

  const openEditModal = (video: Video) => {
    setEditingVideo(video);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingVideo(null);
  };

  const handleFormSubmit = async (formData: CreateVideoPayload) => {
    try {
      if (editingVideo) {
        await updateVideo({
          id: editingVideo._id,
          body: formData,
        }).unwrap();
        showSuccess("Class updated successfully!");
      } else {
        await createVideo(formData).unwrap();
        showSuccess("Class created successfully!");
      }
      closeModal();
    } catch (err: any) {
      showError(err?.data?.message || err?.message || "Failed to save video class");
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Video",
      "Delete video?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteVideo(id).unwrap();
              showSuccess("Deleted!");
            } catch {
              showError("Delete failed");
            }
          },
        },
      ]
    );
  };

  const handleToggleLive = async (video: Video) => {
    try {
      await updateVideo({
        id: video._id,
        body: {
          isLive: !video.isLive,
        },
      }).unwrap();

      showSuccess(video.isLive ? "Updated!" : "🔴 LIVE Now!");
    } catch {
      showError("Failed to update status");
    }
  };

  const handleViewDetails = (video: Video) => {
    router.push({
      pathname: "/(app)/classes/[id]",
      params: { id: video._id },
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <FacultyHeader />

      <View style={styles.topActionBar}>
        <View style={styles.titleWrapper}>
          <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>
            📺 Manage Classes
          </Text>
          <Text style={[styles.classesCount, { color: colors.textTertiary }]}>
            {videos.length} {videos.length === 1 ? "Video" : "Videos"}
          </Text>
        </View>

        <Button
          title="Add Video"
          icon={<Plus size={16} color="#FFFFFF" />}
          size="sm"
          onPress={openCreateModal}
        />
      </View>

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
              Loading videos...
            </Text>
          </View>
        ) : videos.length === 0 ? (
          <View
            style={[
              styles.emptyContainer,
              {
                backgroundColor: colors.bgCard,
                borderColor: colors.borderPrimary,
              },
            ]}
          >
            <View
              style={[
                styles.emptyIconCircle,
                { backgroundColor: colors.primary + "15" },
              ]}
            >
              <VideoIcon size={32} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              No videos yet 😕
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
              Click 'Add Video' above to publish your first video lecture.
            </Text>
            <Button
              title="Add Video"
              icon={<Plus size={16} color="#FFFFFF" />}
              onPress={openCreateModal}
              style={{ marginTop: 16 }}
            />
          </View>
        ) : (
          videos.map((video) => (
            <FacultyVideoCard
              key={video._id}
              video={video}
              onEdit={openEditModal}
              onToggleLive={handleToggleLive}
              onDelete={handleDelete}
              onViewDetails={handleViewDetails}
            />
          ))
        )}
      </ScrollView>

      {/* ADD / EDIT MODAL */}
      <FacultyVideoFormModal
        visible={showModal}
        editingVideo={editingVideo}
        assignedTopic={currentUser?.assignedTopic || "General"}
        onClose={closeModal}
        onSubmit={handleFormSubmit}
        loading={creating || updating}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topActionBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  titleWrapper: {
    flex: 1,
    marginRight: 12,
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 2,
  },
  classesCount: {
    fontSize: 13,
    fontWeight: "500",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 90,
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
    borderRadius: 20,
    borderWidth: 1,
    padding: 32,
    alignItems: "center",
    marginTop: 20,
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
});

export default FacultyClassesScreen;

