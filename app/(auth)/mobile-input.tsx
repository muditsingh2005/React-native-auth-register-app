import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { authApi } from "@/services/api/auth";
import { storage } from "@/utils/storage";
import { formatMobileNumber, validateMobile } from "@/utils/validation";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function MobileInputScreen() {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleMobileChange = (text: string) => {
    const formatted = formatMobileNumber(text);
    setMobile(formatted);
    if (error) setError("");
  };

  const handleSendOtp = async () => {
    // Validate mobile number
    if (!validateMobile(mobile)) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await authApi.sendOtp(mobile);

      // Store mobile number for OTP verification
      await storage.setMobileNumber(mobile);

      // Navigate to OTP verification screen
      router.push({
        pathname: "/(auth)/otp-verify",
        params: { mobile },
      });
    } catch (err: any) {
      setError(err.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled = !mobile || mobile.length !== 10 || loading;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome</Text>
            <Text style={styles.subtitle}>
              Enter your mobile number to get started
            </Text>
          </View>
          {/* Input Section */}
          <View style={styles.inputSection}>
            <Input
              label="Mobile Number"
              placeholder="Enter 10-digit mobile number"
              prefix="+91"
              value={mobile}
              onChangeText={handleMobileChange}
              keyboardType="number-pad"
              maxLength={10}
              error={error}
              editable={!loading}
            />
          </View>
          {/* Action Button */}
          <View style={styles.buttonContainer}>
            <Button
              title="Send OTP"
              onPress={handleSendOtp}
              disabled={isButtonDisabled}
              loading={loading}
            />
          </View>
          {/* Info Text */}
          <Text style={styles.infoText}>
            We&apos;ll send you a 4-digit OTP to verify your mobile number
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2D2D2D",
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#CCCCCC",
    lineHeight: 24,
  },
  inputSection: {
    marginBottom: 24,
  },
  buttonContainer: {
    marginBottom: 16,
  },
  infoText: {
    fontSize: 14,
    color: "#999999",
    textAlign: "center",
    lineHeight: 20,
  },
});
