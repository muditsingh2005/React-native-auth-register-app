import { Button } from "@/components/ui/Button";
import { storage } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function FeedbackScreen() {
  const [feedback, setFeedback] = useState("");
  const MAX_LENGTH = 1000;

  const handleSubmit = async () => {
    try {
      const existingData = await storage.getOnboardingData();
      await storage.setOnboardingData({
        personalDetails: existingData?.personalDetails || {
          name: "",
          addressLine1: "",
          pinCode: "",
        },
        playingPreferences: existingData?.playingPreferences || {
          playingStatus: "",
          sportYouLike: "",
        },
        feedback: { feedback },
      });
      await storage.setOnboardingCompleted(true);
      router.replace("/details-summary" as any);
    } catch (error) {
      console.error("Error saving feedback:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.title}>Share Your Feedback</Text>

        <View style={styles.form}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Feedback</Text>
            <View style={styles.textareaContainer}>
              <TextInput
                style={styles.textarea}
                placeholder="Write your suggestion"
                placeholderTextColor="#666666"
                value={feedback}
                onChangeText={setFeedback}
                multiline
                maxLength={MAX_LENGTH}
                textAlignVertical="top"
              />
              <Text style={styles.charCount}>
                {feedback.length}/{MAX_LENGTH}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Submit"
          onPress={handleSubmit}
          style={styles.submitButton}
        />
      </View>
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
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 40,
  },
  form: {
    gap: 24,
  },
  fieldContainer: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#FFFFFF",
  },
  textareaContainer: {
    position: "relative",
  },
  textarea: {
    backgroundColor: "transparent",
    borderColor: "#555555",
    borderWidth: 1,
    borderRadius: 8,
    color: "#FFFFFF",
    fontSize: 16,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 40,
    minHeight: 180,
  },
  charCount: {
    position: "absolute",
    bottom: 12,
    right: 16,
    fontSize: 14,
    color: "#999999",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: "#2D2D2D",
  },
  submitButton: {
    width: "100%",
  },
});
