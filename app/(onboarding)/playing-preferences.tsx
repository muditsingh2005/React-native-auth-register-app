import { Button } from "@/components/ui/Button";
import { PlayingPreferences } from "@/types/onboarding";
import { storage } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PLAYING_STATUS_OPTIONS = ["Looking for Playground", "Looking for Player"];

const SPORTS_OPTIONS = [
  "Archery",
  "Badminton",
  "Basketball",
  "Boxing",
  "Cricket",
  "Football",
  "Hockey",
  "Tennis",
  "Volleyball",
];

export default function PlayingPreferencesScreen() {
  const [formData, setFormData] = useState<PlayingPreferences>({
    playingStatus: "",
    sportYouLike: "",
  });
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showSportModal, setShowSportModal] = useState(false);

  const handleNext = async () => {
    if (formData.playingStatus && formData.sportYouLike) {
      try {
        const existingData = await storage.getOnboardingData();
        await storage.setOnboardingData({
          personalDetails: existingData?.personalDetails || {
            name: "",
            addressLine1: "",
            pinCode: "",
          },
          playingPreferences: formData,
          feedback: existingData?.feedback || { feedback: "" },
        });
        router.replace("/feedback" as any);
      } catch (error) {
        console.error("Error saving data:", error);
      }
    }
  };

  const isFormValid = formData.playingStatus && formData.sportYouLike;

  return (
    <View style={styles.container}>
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

        <Text style={styles.title}>Enter your details</Text>

        <View style={styles.form}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Playing Status</Text>
            <Pressable
              style={styles.dropdown}
              onPress={() => setShowStatusModal(true)}
            >
              <Text
                style={[
                  styles.dropdownText,
                  !formData.playingStatus && styles.placeholderText,
                ]}
              >
                {formData.playingStatus || "Looking for Playground"}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#999999" />
            </Pressable>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Sport you like *</Text>
            <Pressable
              style={styles.dropdown}
              onPress={() => setShowSportModal(true)}
            >
              <Text
                style={[
                  styles.dropdownText,
                  !formData.sportYouLike && styles.placeholderText,
                ]}
              >
                {formData.sportYouLike || "Badminton"}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#999999" />
            </Pressable>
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

      {/* Playing Status Modal */}
      <Modal
        visible={showStatusModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowStatusModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowStatusModal(false)}
        >
          <View style={styles.modalContent}>
            {PLAYING_STATUS_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.modalOption}
                onPress={() => {
                  setFormData({ ...formData, playingStatus: option });
                  setShowStatusModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Sport Modal */}
      <Modal
        visible={showSportModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSportModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowSportModal(false)}
        >
          <View style={styles.modalContent}>
            <ScrollView style={styles.modalScroll}>
              {SPORTS_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.modalOption}
                  onPress={() => {
                    setFormData({ ...formData, sportYouLike: option });
                    setShowSportModal(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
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
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "transparent",
    borderColor: "#555555",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 50,
  },
  dropdownText: {
    fontSize: 16,
    color: "#FFFFFF",
    flex: 1,
  },
  placeholderText: {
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
  nextButton: {
    width: "100%",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    marginHorizontal: 24,
    maxHeight: 250,
    width: "85%",
    overflow: "hidden",
  },
  modalScroll: {
    maxHeight: 250,
  },
  modalOption: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  modalOptionText: {
    fontSize: 16,
    color: "#000000",
  },
});
