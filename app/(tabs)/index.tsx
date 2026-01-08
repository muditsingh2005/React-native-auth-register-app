import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Button } from "@/components/ui/Button";
import { storage } from "@/utils/storage";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      await storage.clearAuth();
      router.replace("/(auth)/mobile-input");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title">Welcome!</ThemedText>
        <ThemedText style={styles.subtitle}>
          You have successfully logged in.
        </ThemedText>
        <Button
          title="Logout"
          onPress={handleLogout}
          loading={loading}
          variant="secondary"
          style={styles.logoutButton}
        />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 24,
  },
  subtitle: {
    textAlign: "center",
    opacity: 0.7,
  },
  logoutButton: {
    marginTop: 24,
    minWidth: 150,
  },
});
