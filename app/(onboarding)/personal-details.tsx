import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PersonalDetails } from "@/types/onboarding";
import { storage } from "@/utils/storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function PersonalDetailsScreen() {
  const [formData, setFormData] = useState<PersonalDetails>({
    name: "",
    addressLine1: "",
    addressLine2: "",
    pinCode: "",
  });
  const [errors, setErrors] = useState<Partial<PersonalDetails>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<PersonalDetails> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = "Address is required";
    }

    if (!formData.pinCode.trim()) {
      newErrors.pinCode = "Pin Code is required";
    } else if (!/^\d{5,6}$/.test(formData.pinCode)) {
      newErrors.pinCode = "Invalid Pin Code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (validateForm()) {
      try {
        const existingData = await storage.getOnboardingData();
        await storage.setOnboardingData({
          personalDetails: formData,
          playingPreferences: existingData?.playingPreferences || {
            playingStatus: "",
            sportYouLike: "",
          },
          feedback: existingData?.feedback || { feedback: "" },
        });
        router.replace("/playing-preferences" as any);
      } catch (error) {
        console.error("Error saving data:", error);
      }
    }
  };

  const isFormValid =
    formData.name.trim() &&
    formData.addressLine1.trim() &&
    formData.pinCode.trim() &&
    /^\d{5,6}$/.test(formData.pinCode);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Enter your details</Text>

        <View style={styles.form}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Name*</Text>
            <Input
              placeholder="antoine@soch.at"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              error={errors.name}
              autoCapitalize="words"
              style={styles.input}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Address*</Text>
            <Input
              placeholder="Address Line 1"
              value={formData.addressLine1}
              onChangeText={(text) =>
                setFormData({ ...formData, addressLine1: text })
              }
              error={errors.addressLine1}
              style={styles.input}
            />
            <Input
              placeholder="Address Line 2 (Optional)"
              value={formData.addressLine2}
              onChangeText={(text) =>
                setFormData({ ...formData, addressLine2: text })
              }
              style={[styles.input, styles.inputSpacing]}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Pin Code*</Text>
            <Input
              placeholder="110224"
              value={formData.pinCode}
              onChangeText={(text) =>
                setFormData({ ...formData, pinCode: text })
              }
              error={errors.pinCode}
              keyboardType="numeric"
              maxLength={6}
              style={styles.input}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Next"
          onPress={handleNext}
          disabled={!isFormValid}
          style={styles.nextButton}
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
    paddingTop: 60,
    paddingBottom: 100,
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
  input: {
    backgroundColor: "#1A1A1A",
    borderColor: "#555555",
    borderWidth: 1,
    borderRadius: 8,
    color: "#FFFFFF",
    fontSize: 16,
  },
  inputSpacing: {
    marginTop: 8,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: "#2D2D2D",
  },
  nextButton: {
    width: "100%",
  },
});
