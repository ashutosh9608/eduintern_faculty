// src/feature/faculty/components/FacultyDoubtPanel.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import {
  MessageCircle,
  CheckCircle,
  Send,
  User,
  Clock,
  Filter,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { useFacultyDoubts } from "../hooks/useFacultyDoubt";
import {
  useReplyDoubtMutation,
  useUpdateDoubtStatusMutation,
} from "../api/facultyApi";
import { Doubt } from "../types/doubt.constant";

interface FacultyDoubtPanelProps {
  videoId: string;
}

export function FacultyDoubtPanel({ videoId }: FacultyDoubtPanelProps) {
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();
  const { doubts, isLoading } = useFacultyDoubts(videoId);

  const [replyDoubt, { isLoading: replying }] = useReplyDoubtMutation();
  const [updateStatus] = useUpdateDoubtStatusMutation();

  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "pending" | "answered" | "resolved"
  >("all");

  const submitReply = async (id: string) => {
    if (!replyText.trim()) return;

    try {
      await replyDoubt({
        id,
        reply: replyText.trim(),
        attachments: [],
      }).unwrap();

      showSuccess("Reply sent successfully");
      setReplyText("");
      setReplyingTo(null);
    } catch {
      showError("Failed to send reply");
    }
  };

  const markAsResolved = async (id: string) => {
    try {
      await updateStatus({
        id,
        status: "resolved",
      }).unwrap();

      showSuccess("Marked as resolved");
    } catch {
      showError("Failed to update doubt status");
    }
  };

  const filteredDoubts =
    filterStatus === "all"
      ? doubts
      : doubts.filter((d: Doubt) => d.status === filterStatus);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textTertiary }]}>
          Loading student doubts...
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
      {/* PANEL HEADER */}
      <View style={styles.panelHeader}>
        <View style={styles.headerLeft}>
          <MessageCircle size={20} color={colors.primary} />
          <Text style={[styles.panelTitle, { color: colors.textPrimary }]}>
            Student Doubts ({doubts.length})
          </Text>
        </View>
      </View>

      {/* FILTER PILLS */}
      <View style={styles.filterRow}>
        {(["all", "pending", "answered", "resolved"] as const).map((st) => {
          const isSelected = filterStatus === st;
          return (
            <TouchableOpacity
              key={st}
              style={[
                styles.filterPill,
                {
                  backgroundColor: isSelected
                    ? colors.primary
                    : colors.bgSecondary,
                  borderColor: isSelected
                    ? colors.primary
                    : colors.borderPrimary,
                },
              ]}
              onPress={() => setFilterStatus(st)}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color: isSelected ? "#FFFFFF" : colors.textSecondary,
                    fontWeight: isSelected ? "700" : "500",
                  },
                ]}
              >
                {st.charAt(0).toUpperCase() + st.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* DOUBTS LIST */}
      {filteredDoubts.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            No doubts found
          </Text>
        </View>
      ) : (
        <View style={styles.doubtsList}>
          {filteredDoubts.map((doubt: Doubt) => {
            const doubtId = doubt._id || "";
            const isReplying = replyingTo === doubtId;

            return (
              <View
                key={doubtId}
                style={[
                  styles.doubtItem,
                  {
                    backgroundColor: colors.bgSecondary,
                    borderColor: colors.borderPrimary,
                  },
                ]}
              >
                {/* DOUBT HEADER */}
                <View style={styles.doubtHeader}>
                  <View style={styles.studentInfo}>
                    <View
                      style={[
                        styles.avatar,
                        { backgroundColor: colors.primary + "20" },
                      ]}
                    >
                      <User size={14} color={colors.primary} />
                    </View>
                    <View>
                      <Text
                        style={[styles.subject, { color: colors.textPrimary }]}
                      >
                        {doubt.subject}
                      </Text>
                      <Text
                        style={[
                          styles.studentName,
                          { color: colors.textTertiary },
                        ]}
                      >
                        {doubt.studentName || "Student"}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.statusGroup}>
                    <View
                      style={[
                        styles.statusBadge,
                        doubt.status === "resolved"
                          ? { backgroundColor: colors.successBg }
                          : doubt.status === "answered"
                          ? { backgroundColor: colors.warningBg }
                          : { backgroundColor: colors.bgTertiary },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          doubt.status === "resolved"
                            ? { color: colors.successText }
                            : doubt.status === "answered"
                            ? { color: colors.warningText }
                            : { color: colors.textSecondary },
                        ]}
                      >
                        {doubt.status}
                      </Text>
                    </View>

                    {doubt.status !== "resolved" && (
                      <TouchableOpacity
                        onPress={() => markAsResolved(doubtId)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <CheckCircle size={18} color="#10B981" />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {/* QUESTION MESSAGE */}
                <Text
                  style={[styles.messageText, { color: colors.textSecondary }]}
                >
                  {doubt.message}
                </Text>

                {/* REPLIES THREAD */}
                {doubt.replies && doubt.replies.length > 0 && (
                  <View style={styles.repliesThread}>
                    {doubt.replies.map((reply, idx) => {
                      const isFaculty = reply.senderRole === "faculty";
                      return (
                        <View
                          key={idx}
                          style={[
                            styles.replyBubble,
                            {
                              backgroundColor: isFaculty
                                ? colors.primary + "12"
                                : colors.bgCard,
                              borderColor: isFaculty
                                ? colors.primary + "30"
                                : colors.borderPrimary,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.replySender,
                              {
                                color: isFaculty
                                  ? colors.primary
                                  : colors.textPrimary,
                              },
                            ]}
                          >
                            {reply.senderName || (isFaculty ? "Faculty" : "Student")}:
                          </Text>
                          <Text
                            style={[
                              styles.replyMessage,
                              { color: colors.textSecondary },
                            ]}
                          >
                            {reply.message}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                )}

                {/* REPLY INPUT / BUTTON */}
                {isReplying ? (
                  <View style={styles.replyBox}>
                    <TextInput
                      style={[
                        styles.replyInput,
                        {
                          backgroundColor: colors.bgInput,
                          borderColor: colors.borderPrimary,
                          color: colors.textPrimary,
                        },
                      ]}
                      placeholder="Type your explanation or answer..."
                      placeholderTextColor={colors.textMuted}
                      value={replyText}
                      onChangeText={setReplyText}
                      multiline
                      numberOfLines={3}
                    />

                    <View style={styles.replyBtnRow}>
                      <TouchableOpacity
                        style={[
                          styles.cancelReplyBtn,
                          { borderColor: colors.borderPrimary },
                        ]}
                        onPress={() => {
                          setReplyingTo(null);
                          setReplyText("");
                        }}
                      >
                        <Text
                          style={[
                            styles.cancelReplyText,
                            { color: colors.textSecondary },
                          ]}
                        >
                          Cancel
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.sendReplyBtn,
                          { backgroundColor: colors.primary },
                        ]}
                        onPress={() => submitReply(doubtId)}
                        disabled={replying}
                      >
                        {replying ? (
                          <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                          <>
                            <Send size={14} color="#FFFFFF" />
                            <Text style={styles.sendReplyText}>Send Answer</Text>
                          </>
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.openReplyBtn}
                    onPress={() => {
                      setReplyingTo(doubtId);
                      setReplyText("");
                    }}
                  >
                    <Text
                      style={[styles.openReplyText, { color: colors.primary }]}
                    >
                      + Answer Question
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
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
    marginBottom: 14,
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
  filterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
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
  doubtsList: {
    gap: 12,
  },
  doubtItem: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  doubtHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  studentInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  subject: {
    fontSize: 14,
    fontWeight: "700",
  },
  studentName: {
    fontSize: 12,
  },
  statusGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  messageText: {
    fontSize: 13,
    lineHeight: 18,
    marginVertical: 6,
  },
  repliesThread: {
    marginTop: 8,
    gap: 6,
  },
  replyBubble: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  replySender: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 2,
  },
  replyMessage: {
    fontSize: 12,
    lineHeight: 16,
  },
  openReplyBtn: {
    marginTop: 8,
    alignSelf: "flex-start",
  },
  openReplyText: {
    fontSize: 13,
    fontWeight: "700",
  },
  replyBox: {
    marginTop: 10,
  },
  replyInput: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    fontSize: 13,
    minHeight: 60,
    textAlignVertical: "top",
  },
  replyBtnRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 8,
  },
  cancelReplyBtn: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    justifyContent: "center",
  },
  cancelReplyText: {
    fontSize: 12,
    fontWeight: "600",
  },
  sendReplyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
  },
  sendReplyText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
});

export default FacultyDoubtPanel;

