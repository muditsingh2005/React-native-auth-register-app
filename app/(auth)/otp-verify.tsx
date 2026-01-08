import { OTPInput } from "@/components/ui/OTPInput";
import { authApi } from "@/services/api/auth";
import { storage } from "@/utils/storage";
import { validateOtp } from "@/utils/validation";
import { router, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// SMS Retriever for Android
let SmsRetriever: any;
if (Platform.OS === "android") {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    SmsRetriever = require("react-native-sms-retriever").default;
  } catch {
    console.log("SMS Retriever not available");
  }
}

const RESEND_TIMER = 60; // 60 seconds

export default function OTPVerifyScreen() {
  const params = useLocalSearchParams<{ mobile: string }>();
  const mobile = params.mobile || "";

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(RESEND_TIMER);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer for resend
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  // Setup SMS auto-read for Android
  useEffect(() => {
    if (Platform.OS === "android" && SmsRetriever) {
      setupSmsListener();
    }
    return () => {
      if (Platform.OS === "android" && SmsRetriever) {
        try {
          SmsRetriever.removeSmsListener();
        } catch {
          console.log("Error removing SMS listener");
        }
      }
    };
  }, []);

  const setupSmsListener = useCallback(async () => {
    try {
      const registered = await SmsRetriever.startSmsRetriever();
      if (registered) {
        SmsRetriever.addSmsListener((event: any) => {
          if (event && event.message) {
            // Extract OTP from SMS (assuming format contains 4 digits)
            const otpMatch = event.message.match(/\b\d{4}\b/);
            if (otpMatch) {
              const extractedOtp = otpMatch[0].split("");
              setOtp(extractedOtp);
            }
          }
        });
      }
    } catch {
      console.log("Failed to start SMS retriever");
    }
  }, []);

  const handleVerifyOtp = useCallback(
    async (otpString?: string) => {
      const otpToVerify = otpString || otp.join("");

      if (!validateOtp(otpToVerify)) {
        setError(true);
        return;
      }

      setLoading(true);
      setError(false);

      try {
        const response = await authApi.verifyOtp(mobile, otpToVerify);

        if (response.token) {
          // Store auth token
          await storage.setAuthToken(response.token);
        }

        // Check if onboarding is completed
        const onboardingCompleted = await storage.isOnboardingCompleted();

        if (onboardingCompleted) {
          // Navigate to details summary if already completed
          router.replace("/(onboarding)/details-summary");
        } else {
          // Navigate to onboarding flow
          router.replace("/(onboarding)/personal-details");
        }
      } catch (err: any) {
        setError(true);
        setOtp(["", "", "", ""]);
        Alert.alert("Error", err.message || "Invalid OTP. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [mobile, otp]
  );

  // Auto-submit when OTP is complete
  useEffect(() => {
    const otpString = otp.join("");
    if (otpString.length === 4 && validateOtp(otpString)) {
      handleVerifyOtp(otpString);
    }
  }, [otp, handleVerifyOtp]);

  const handleOtpChange = (newOtp: string[]) => {
    setOtp(newOtp);
    if (error) setError(false);
  };

  const handleResendOtp = async () => {
    if (!canResend) return;

    setLoading(true);
    setError(false);

    try {
      await authApi.resendOtp(mobile);

      // Reset timer
      setResendTimer(RESEND_TIMER);
      setCanResend(false);

      Alert.alert("Success", "OTP has been resent to your mobile number");
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.message || "Failed to resend OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChangeNumber = () => {
    router.back();
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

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
            <Text style={styles.title}>Verify OTP</Text>
            <Text style={styles.subtitle}>Enter the 4-digit code sent to</Text>
            <Text style={styles.mobileNumber}>+91 {mobile}</Text>
          </View>
          {/* OTP Input */}
          <View style={styles.otpSection}>
            <OTPInput
              value={otp}
              onChange={handleOtpChange}
              error={error}
              length={4}
            />
          </View>
          {/* Resend Section */}
          <View style={styles.resendSection}>
            {!canResend ? (
              <Text style={styles.timerText}>
                Resend OTP in {formatTimer(resendTimer)}
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResendOtp} disabled={loading}>
                <Text style={styles.resendText}>Resend OTP</Text>
              </TouchableOpacity>
            )}
          </View>
          {/* Change Number Link */}
          <TouchableOpacity
            style={styles.changeNumberContainer}
            onPress={handleChangeNumber}
            disabled={loading}
          >
            <Text style={styles.changeNumberText}>Change mobile number?</Text>
          </TouchableOpacity>
          {/* Info Text */}
          <Text style={styles.infoText}>
            {Platform.OS === "android"
              ? "OTP will be auto-detected from SMS"
              : "Please enter the OTP manually"}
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
  mobileNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#818CF8",
    marginTop: 4,
  },
  otpSection: {
    marginBottom: 32,
  },
  resendSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  timerText: {
    fontSize: 14,
    color: "#999999",
  },
  resendText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#818CF8",
  },
  changeNumberContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  changeNumberText: {
    fontSize: 14,
    color: "#CCCCCC",
    textDecorationLine: "underline",
  },
  infoText: {
    fontSize: 12,
    color: "#999999",
    textAlign: "center",
    lineHeight: 18,
  },
});
