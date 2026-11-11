// src/feature/faculty/components/FacultyVideoFormModal.tsx

import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Video as VideoIcon, Save, Play } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { CreateVideoPayload, Video } from "../types/classes";

interface FacultyVideoFormModalProps {
  visible: boolean;
  editingVideo: Video | null;
  assignedTopic: string;
  onClose: () => void;
  onSubmit: (formData: CreateVideoPayload) => Promise<void>;
  loading: boolean;
}

export function FacultyVideoFormModal({
  visible,
  editingVideo,
  assignedTopic,
  onClose,
  onSubmit,
  loading,
}: FacultyVideoFormModalProps) {
  const { colors } = useTheme();
  const { showError } = useFeedback();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [isLive, setIsLive] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; youtubeUrl?: string }>({});

  useEffect(() => {
    if (editingVideo) {
      setTitle(editingVideo.title || "");
      setDescription(editingVideo.description || "");
      setYoutubeUrl(editingVideo.youtubeUrl || "");
      setIsLive(Boolean(editingVideo.isLive));
    } else {
      setTitle("");
      setDescription("");
      setYoutubeUrl("");
      setIsLive(false);
    }
    setErrors({});
  }, [editingVideo, visible]);

  const validate = () => {
    const errs: { title?: string; youtubeUrl?: string } = {};
    if (!title.trim()) {
      errs.title = "Video title is required";
    }
    if (!youtubeUrl.trim()) {
      errs.youtubeUrl = "YouTube URL is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    if (!assignedTopic) {
      showError("Faculty assigned topic is missing. Please re-login.");
      return;
    }

    await onSubmit({
      title: title.trim(),
      description: description.trim(),
      youtubeUrl: youtubeUrl.trim(),
      topic: assignedTopic,
      isLive,
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View
          style={[
            styles.modalContent,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          {/* MODAL HEADER */}
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.headerLeft}>
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <VideoIcon size={20} color={colors.primary} />
              </View>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                {editingVideo ? "Edit Video" : "Add Video"}
              </Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: colors.bgSecondary }]}
            >
              <X size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* FORM BODY */}
          <ScrollView
            style={styles.formScroll}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* LOCKED TOPIC INDICATOR */}
            <View
              style={[
                styles.topicInfoBadge,
                { backgroundColor: colors.primary + "12", borderColor: colors.primary + "30" },
              ]}
            >
              <Text style={[styles.topicInfoLabel, { color: colors.primary }]}>
                ASSIGNED TOPIC (LOCKED):
              </Text>
              <Text style={[styles.topicInfoValue, { color: colors.textPrimary }]}>
                {assignedTopic || "General"}
              </Text>
            </View>

            <Input
              label="Title"
              placeholder="Title"
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              error={errors.title}
            />

            <Input
              label="YouTube URL"
              placeholder="YouTube URL"
              value={youtubeUrl}
              onChangeText={(text) => {
                setYoutubeUrl(text);
                if (errors.youtubeUrl)
                  setErrors((prev) => ({ ...prev, youtubeUrl: undefined }));
              }}
              error={errors.youtubeUrl}
              leftIcon={<Play size={18} color="#EF4444" />}
              helperText="Paste standard YouTube watch URL, shorts, or live link"
            />

            <Input
              label="Description (Optional)"
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              inputStyle={{ minHeight: 70, textAlignVertical: "top" }}
            />

            {/* LIVE TOGGLE SWITCH */}
            <View
              style={[
                styles.switchRow,
                {
                  backgroundColor: colors.bgSecondary,
                  borderColor: colors.borderPrimary,
                },
              ]}
            >
              <View style={styles.switchInfo}>
                <Text style={[styles.switchLabel, { color: colors.textPrimary }]}>
                  Mark as Live
                </Text>
                <Text style={[styles.switchDesc, { color: colors.textTertiary }]}>
                  Enables live badges and student live chat
                </Text>
              </View>
              <Switch
                value={isLive}
                onValueChange={setIsLive}
                trackColor={{ false: colors.borderSecondary, true: "#EF4444" }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* ACTION BUTTONS */}
            <View style={styles.btnRow}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={onClose}
                style={styles.actionButton}
              />
              <Button
                title={loading ? "Saving..." : "Save"}
                icon={<Save size={16} color="#FFFFFF" />}
                loading={loading}
                onPress={handleSave}
                style={styles.actionButton}
              />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    maxHeight: "85%",
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 16,
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  formScroll: {
    paddingBottom: 20,
  },
  topicInfoBadge: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  topicInfoLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  topicInfoValue: {
    fontSize: 14,
    fontWeight: "700",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  switchInfo: {
    flex: 1,
    paddingRight: 10,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  switchDesc: {
    fontSize: 12,
  },
  btnRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
  },
});

export default FacultyVideoFormModal;

