// src/context/FeedbackContext.tsx

import React, { createContext, useState, useCallback, ReactNode } from "react";
import { View, Text, StyleSheet, Animated, Dimensions } from "react-native";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastOptions {
  message: string;
  type?: ToastType;
  duration?: number;
}

interface FeedbackContextType {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
}

export const FeedbackContext = createContext<FeedbackContextType>({
  showToast: () => {},
  showSuccess: () => {},
  showError: () => {},
  showWarning: () => {},
  showInfo: () => {},
});

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<{
    id: number;
    message: string;
    type: ToastType;
  } | null>(null);

  const [fadeAnim] = useState(new Animated.Value(0));

  const hideToast = useCallback(() => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setToast(null);
    });
  }, [fadeAnim]);

  const showToast = useCallback(
    (message: string, type: ToastType = "info", duration = 3000) => {
      const id = Date.now();
      setToast({ id, message, type });

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();

      setTimeout(() => {
        hideToast();
      }, duration);
    },
    [fadeAnim, hideToast]
  );

  const showSuccess = useCallback((msg: string) => showToast(msg, "success"), [showToast]);
  const showError = useCallback((msg: string) => showToast(msg, "error"), [showToast]);
  const showWarning = useCallback((msg: string) => showToast(msg, "warning"), [showToast]);
  const showInfo = useCallback((msg: string) => showToast(msg, "info"), [showToast]);

  const getToastColors = (type: ToastType) => {
    switch (type) {
      case "success":
        return { bg: "#065F46", border: "#10B981", icon: "#34D399" };
      case "error":
        return { bg: "#7F1D1D", border: "#EF4444", icon: "#F87171" };
      case "warning":
        return { bg: "#78350F", border: "#F59E0B", icon: "#FBBF24" };
      default:
        return { bg: "#1E3A8A", border: "#3B82F6", icon: "#60A5FA" };
    }
  };

  const getToastIcon = (type: ToastType) => {
    const size = 18;
    const color = getToastColors(type).icon;
    switch (type) {
      case "success":
        return <CheckCircle2 size={size} color={color} />;
      case "error":
        return <AlertCircle size={size} color={color} />;
      case "warning":
        return <AlertTriangle size={size} color={color} />;
      default:
        return <Info size={size} color={color} />;
    }
  };

  return (
    <FeedbackContext.Provider
      value={{
        showToast,
        showSuccess,
        showError,
        showWarning,
        showInfo,
      }}
    >
      {children}
      {toast && (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              top: insets.top + 10,
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
          pointerEvents="none"
        >
          <View
            style={[
              styles.toastBox,
              {
                backgroundColor: getToastColors(toast.type).bg,
                borderColor: getToastColors(toast.type).border,
              },
            ]}
          >
            {getToastIcon(toast.type)}
            <Text style={styles.toastText}>{toast.message}</Text>
          </View>
        </Animated.View>
      )}
    </FeedbackContext.Provider>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 9999,
    alignItems: "center",
  },
  toastBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    maxWidth: width - 32,
    gap: 10,
  },
  toastText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    flexShrink: 1,
  },
});
