import { storage } from "@/utils/storage";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function Index() {
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await storage.getAuthToken();

      if (token) {
        // User is authenticated, check if onboarding is completed
        const onboardingCompleted = await storage.isOnboardingCompleted();

        if (onboardingCompleted) {
          // Go to details summary
          router.replace("/(onboarding)/details-summary");
        } else {
          // Go to onboarding flow
          router.replace("/(onboarding)/personal-details");
        }
      } else {
        // User is not authenticated, go to auth flow
        router.replace("/(auth)/mobile-input");
      }
    } catch (error) {
      // On error, default to auth flow
      router.replace("/(auth)/mobile-input");
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#4F46E5" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
});
