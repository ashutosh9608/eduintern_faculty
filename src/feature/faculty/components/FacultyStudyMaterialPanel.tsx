// src/feature/faculty/components/FacultyStudyMaterialPanel.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as WebBrowser from "expo-web-browser";
import {
  FolderOpen,
  Plus,
  Trash2,
  ExternalLink,
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  Link as LinkIcon,
  X,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { useFacultyStudyMaterials } from "../hooks/useFacultyStudyMaterial";
import {
  useCreateStudyMaterialMutation,
  useDeleteStudyMaterialMutation,
} from "../api/facultyApi";
import { FileType, StudyMaterial } from "../types/studyMaterials.type";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

interface FacultyStudyMaterialPanelProps {
  videoId: string;
}

export function FacultyStudyMaterialPanel({
  videoId,
}: FacultyStudyMaterialPanelProps) {
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [driveLink, setDriveLink] = useState("");
  const [fileType, setFileType] = useState<FileType>("pdf");

  const { materials, isLoading } = useFacultyStudyMaterials(videoId);

  const [createMaterial, { isLoading: submitting }] =
    useCreateStudyMaterialMutation();
  const [deleteMaterial] = useDeleteStudyMaterialMutation();

  const handleSubmit = async () => {
    if (!title.trim() || !driveLink.trim()) {
      showError("Title and Drive link are required");
      return;
    }

    try {
      await createMaterial({
        videoId,
        title: title.trim(),
        driveLink: driveLink.trim(),
        fileType,
      }).unwrap();

      showSuccess("Study material added!");
      setTitle("");
      setDriveLink("");
      setFileType("pdf");
      setShowForm(false);
    } catch {
      showError("Failed to add material");
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Remove Material",
      "Remove this material?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteMaterial(id).unwrap();
              showSuccess("Removed");
            } catch {
              showError("Failed to delete");
            }
          },
        },
      ]
    );
  };

  const openLink = async (url: string) => {
    try {
      let targetUrl = url.trim();
      if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
        targetUrl = `https://${targetUrl}`;
      }
      await WebBrowser.openBrowserAsync(targetUrl);
    } catch {
      showError("Unable to open drive link");
    }
  };

  const getFileIcon = (type: FileType) => {
    const size = 18;
    switch (type) {
      case "pdf":
        return <FileText size={size} color="#EF4444" />;
      case "ppt":
        return <FileSpreadsheet size={size} color="#F59E0B" />;
      case "doc":
        return <FileText size={size} color="#3B82F6" />;
      case "image":
        return <ImageIcon size={size} color="#10B981" />;
      default:
        return <LinkIcon size={size} color="#8B5CF6" />;
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
          Loading study materials...
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.panel,
        {
          backgroundColor: colors.bgCard,
          borderColor: colors.borderPrimary,
        },
      ]}
    >
      {/* HEADER */}
      <View style={styles.panelHeader}>
        <View style={styles.headerLeft}>
          <FolderOpen size={20} color={colors.primary} />
          <Text style={[styles.panelTitle, { color: colors.textPrimary }]}>
            Study Materials (Drive Links)
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          onPress={() => setShowForm(!showForm)}
        >
          {showForm ? (
            <X size={15} color="#FFFFFF" />
          ) : (
            <Plus size={15} color="#FFFFFF" />
          )}
          <Text style={styles.addBtnText}>
            {showForm ? "Cancel" : "Add Link"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ADD FORM */}
      {showForm && (
        <View
          style={[
            styles.formCard,
            {
              backgroundColor: colors.bgSecondary,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <Text style={[styles.formTitle, { color: colors.textPrimary }]}>
            Add Study Material (Drive Link)
          </Text>

          <Input
            label="Title"
            placeholder="e.g., Class 1 PPT"
            value={title}
            onChangeText={setTitle}
          />

          <Input
            label="Google Drive Link"
            placeholder="https://drive.google.com/..."
            value={driveLink}
            onChangeText={setDriveLink}
            helperText="Make sure link is public"
          />

          {/* FILE TYPE SELECTOR */}
          <Text style={[styles.typeLabel, { color: colors.textSecondary }]}>
            File Type
          </Text>
          <View style={styles.typeRow}>
            {(["pdf", "ppt", "doc", "image", "other"] as const).map((t) => {
              const selected = fileType === t;
              return (
                <TouchableOpacity
                  key={t}
                  style={[
                    styles.typePill,
                    {
                      backgroundColor: selected
                        ? colors.primary
                        : colors.bgCard,
                      borderColor: selected
                        ? colors.primary
                        : colors.borderPrimary,
                    },
                  ]}
                  onPress={() => setFileType(t)}
                >
                  <Text
                    style={[
                      styles.typePillText,
                      {
                        color: selected ? "#FFFFFF" : colors.textSecondary,
                        fontWeight: selected ? "700" : "500",
                      },
                    ]}
                  >
                    {t.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Button
            title={submitting ? "Adding..." : "Add"}
            loading={submitting}
            onPress={handleSubmit}
            style={styles.submitMaterialBtn}
          />
        </View>
      )}

      {/* MATERIALS LIST */}
      {materials.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            No materials yet
          </Text>
        </View>
      ) : (
        <View style={styles.materialsList}>
          {materials.map((mat: StudyMaterial) => (
            <View
              key={mat._id}
              style={[
                styles.materialItem,
                {
                  backgroundColor: colors.bgSecondary,
                  borderColor: colors.borderPrimary,
                },
              ]}
            >
              <View style={styles.materialLeft}>
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: colors.bgCard },
                  ]}
                >
                  {getFileIcon(mat.fileType)}
                </View>
                <View style={styles.materialInfo}>
                  <Text
                    style={[styles.materialTitle, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {mat.title}
                  </Text>
                  <Text
                    style={[styles.driveLink, { color: colors.textTertiary }]}
                    numberOfLines={1}
                  >
                    {mat.driveLink}
                  </Text>
                </View>
              </View>

              <View style={styles.materialActions}>
                <TouchableOpacity
                  style={[
                    styles.actionCircleBtn,
                    { backgroundColor: colors.primary + "15" },
                  ]}
                  onPress={() => openLink(mat.driveLink)}
                  accessibilityLabel="Open Drive Link"
                >
                  <ExternalLink size={16} color={colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionCircleBtn,
                    { backgroundColor: colors.dangerBg },
                  ]}
                  onPress={() => handleDelete(mat._id)}
                  accessibilityLabel="Delete Material"
                >
                  <Trash2 size={16} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  panelHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  panelTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  formCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 16,
  },
  formTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 12,
  },
  typeLabel: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 6,
  },
  typeRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  typePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
  },
  typePillText: {
    fontSize: 11,
  },
  submitMaterialBtn: {
    marginTop: 4,
  },
  loadingContainer: {
    padding: 32,
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    fontSize: 13,
  },
  emptyState: {
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
  },
  materialsList: {
    gap: 10,
  },
  materialItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  materialLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
    marginRight: 10,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  materialInfo: {
    flex: 1,
  },
  materialTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  driveLink: {
    fontSize: 12,
  },
  materialActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  actionCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default FacultyStudyMaterialPanel;

