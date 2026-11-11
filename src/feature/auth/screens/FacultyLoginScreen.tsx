// src/feature/auth/screens/FacultyLoginScreen.tsx

import { Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react-native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { useFeedback } from "../../../hooks/useFeedback";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../hook/useAuth";
import { Images } from "../../../constants/images";

export function FacultyLoginScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const { login, isLoginLoading } = useAuth();
  const { showSuccess, showError } = useFeedback();

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ loginId?: string; password?: string }>({});

  const validate = () => {
    const errs: { loginId?: string; password?: string } = {};
    if (!loginId.trim()) {
      errs.loginId = "Faculty Login ID / Email is required";
    }
    if (!password) {
      errs.password = "Password is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      const res = await login({ loginId: loginId.trim(), password });
      console.log("response", res);
      if (res.success) {
        showSuccess("Welcome back, Faculty!");
      } else {
        showError(res.message || "Invalid credentials");
      }
    } catch (err: any) {
      showError(err?.data?.message || err?.message || "Login failed");
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.bgPrimary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* HERO BRAND HEADER */}
        <View style={styles.heroSection}>
          <View style={styles.logoWrapper}>
            <Image
              source={Images.headerLogo}
              style={styles.brandLogo}
              resizeMode="contain"
            />
          </View>

          <View style={[styles.portalBadge, { backgroundColor: colors.primary + "18" }]}>
            <Text style={[styles.portalBadgeText, { color: colors.primary }]}>
              FACULTY PORTAL
            </Text>
          </View>

          <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
            Sign in to manage your classes and students.
          </Text>
        </View>

        {/* LOGIN FORM CARD */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <Input
            label="Email"
            placeholder="faculty@eduintern.com"
            value={loginId}
            onChangeText={(text) => {
              setLoginId(text);
              if (errors.loginId) setErrors((prev) => ({ ...prev, loginId: undefined }));
            }}
            autoCapitalize="none"
            keyboardType="email-address"
            error={errors.loginId}
            leftIcon={<Mail size={18} color={colors.textMuted} />}
          />

          <Input
            label="Password"
            placeholder="Enter password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            secureTextEntry={!showPassword}
            error={errors.password}
            leftIcon={<Lock size={18} color={colors.textMuted} />}
            rightIcon={
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                {showPassword ? (
                  <EyeOff size={18} color={colors.textMuted} />
                ) : (
                  <Eye size={18} color={colors.textMuted} />
                )}
              </TouchableOpacity>
            }
          />

          <Button
            title={isLoginLoading ? "Signing in..." : "Login"}
            icon={<LogIn size={18} color="#FFFFFF" />}
            size="lg"
            loading={isLoginLoading}
            onPress={handleLogin}
            style={styles.submitBtn}
          />

          <TouchableOpacity
            style={styles.helpLink}
            onPress={() => {
              showSuccess("For faculty account assistance, contact admin at support@eduintern.in");
            }}
          >
            <Text style={[styles.helpText, { color: colors.textTertiary }]}>
              Need help?{" "}
              <Text style={{ color: colors.primary, fontWeight: "600" }}>
                Contact Admin
              </Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER BADGE */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textMuted }]}>
            EduIntern Faculty Management System
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    flexGrow: 1,
    justifyContent: "center",
  },
  heroSection: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  brandLogo: {
    width: 240,
    height: 62,
  },
  portalBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 10,
  },
  portalBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  subtitle: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
    paddingHorizontal: 16,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  submitBtn: {
    marginTop: 8,
  },
  helpLink: {
    marginTop: 18,
    alignItems: "center",
  },
  helpText: {
    fontSize: 13,
  },
  footer: {
    marginTop: 32,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    fontWeight: "500",
  },
});

export default FacultyLoginScreen;

