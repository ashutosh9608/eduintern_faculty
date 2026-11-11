// src/feature/faculty/components/FacultyLiveChat.tsx

import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { MessageCircle, Send, User } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { cacheLessApi } from "../../../lib/baseApi";
import { useAuth } from "../../auth/hook/useAuth";

interface Message {
  _id: string;
  senderName: string;
  senderRole: string;
  message: string;
  createdAt: string;
  clientId?: string;
}

export function FacultyLiveChat({ videoId }: { videoId: string }) {
  const { colors } = useTheme();
  const { currentUser } = useAuth();
  const { showError } = useFeedback();

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [lastTime, setLastTime] = useState<string | null>(null);

  const scrollRef = useRef<ScrollView | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchMessages = async () => {
    if (!videoId) return;
    try {
      const url = lastTime
        ? `/live-chat/${videoId}?lastTime=${lastTime}`
        : `/live-chat/${videoId}`;

      const res = await cacheLessApi.get(url);
      const data = res.data;

      if (data?.messages?.length) {
        setMessages((prev) => {
          const existingIds = new Set(prev.map((m) => m._id));
          const fresh = data.messages.filter(
            (m: Message) => !existingIds.has(m._id)
          );
          return [...prev, ...fresh].slice(-100);
        });

        const lastMsg = data.messages[data.messages.length - 1];
        setLastTime(lastMsg.createdAt);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!videoId) return;
    fetchMessages();

    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(fetchMessages, 4000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [videoId]);

  const sendMessage = async () => {
    if (!newMessage.trim() || sending) return;

    const text = newMessage.trim();
    setNewMessage("");
    setSending(true);

    try {
      await cacheLessApi.post("/live-chat/send", {
        videoId,
        message: text,
      });

      await fetchMessages();
    } catch {
      showError("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const formatTime = (t: string) => {
    try {
      return new Date(t).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bgCard,
          borderColor: colors.borderPrimary,
        },
      ]}
    >
      {/* HEADER */}
      <View style={[styles.header, { borderBottomColor: colors.borderPrimary }]}>
        <MessageCircle size={16} color={colors.primary} />
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          Live Discussion Chat
        </Text>
      </View>

      {/* MESSAGES LIST */}
      <ScrollView
        ref={scrollRef}
        style={[styles.messagesContainer, { backgroundColor: colors.bgSecondary }]}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() =>
          scrollRef.current?.scrollToEnd({ animated: true })
        }
      >
        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        ) : messages.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              No messages yet in this live session. Say hello! 👋
            </Text>
          </View>
        ) : (
          messages.map((m) => {
            const isFaculty = m.senderRole === "faculty" || m.senderRole === "admin";
            return (
              <View key={m._id} style={styles.messageRow}>
                <View style={styles.messageSenderRow}>
                  <Text
                    style={[
                      styles.senderName,
                      { color: isFaculty ? colors.primary : colors.textSecondary },
                    ]}
                  >
                    {m.senderName} {isFaculty && "(Faculty)"}
                  </Text>
                  <Text style={[styles.timeText, { color: colors.textMuted }]}>
                    {formatTime(m.createdAt)}
                  </Text>
                </View>

                <View
                  style={[
                    styles.bubble,
                    {
                      backgroundColor: isFaculty
                        ? colors.primary + "15"
                        : colors.bgCard,
                      borderColor: colors.borderPrimary,
                    },
                  ]}
                >
                  <Text
                    style={[styles.messageBody, { color: colors.textPrimary }]}
                  >
                    {m.message}
                  </Text>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* INPUT */}
      <View style={[styles.inputRow, { borderTopColor: colors.borderPrimary }]}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.bgInput,
              borderColor: colors.borderPrimary,
              color: colors.textPrimary,
            },
          ]}
          placeholder="Send a live message..."
          placeholderTextColor={colors.textMuted}
          value={newMessage}
          onChangeText={setNewMessage}
          maxLength={300}
        />
        <TouchableOpacity
          style={[
            styles.sendBtn,
            {
              backgroundColor: colors.primary,
              opacity: !newMessage.trim() || sending ? 0.6 : 1,
            },
          ]}
          onPress={sendMessage}
          disabled={!newMessage.trim() || sending}
        >
          {sending ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Send size={16} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 320,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 12,
    gap: 10,
  },
  loadingBox: {
    padding: 30,
    alignItems: "center",
  },
  emptyBox: {
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 13,
    textAlign: "center",
  },
  messageRow: {
    gap: 3,
  },
  messageSenderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 2,
  },
  senderName: {
    fontSize: 12,
    fontWeight: "700",
  },
  timeText: {
    fontSize: 10,
  },
  bubble: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    alignSelf: "flex-start",
    maxWidth: "92%",
  },
  messageBody: {
    fontSize: 13,
    lineHeight: 18,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 13,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default FacultyLiveChat;

