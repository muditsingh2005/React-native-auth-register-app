import { Button } from "@/components/ui/Button";
import { storage } from "@/utils/storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function DetailsSummaryScreen() {
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const onboardingData = await storage.getOnboardingData();
      setData(onboardingData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);
      await storage.clearAuth();
      router.replace("/(auth)/mobile-input");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Your details</Text>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Name</Text>
            <Text style={styles.detailValue}>
              {data?.personalDetails?.name || "-"}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Address</Text>
            <Text style={styles.detailValue}>
              {data?.personalDetails?.addressLine1 || "-"}
              {data?.personalDetails?.addressLine2 &&
                `, ${data.personalDetails.addressLine2}`}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Pin Code</Text>
            <Text style={styles.detailValue}>
              {data?.personalDetails?.pinCode || "-"}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Playing Status</Text>
            <Text style={styles.detailValue}>
              {data?.playingPreferences?.playingStatus || "-"}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Sport you like</Text>
            <Text style={styles.detailValue}>
              {data?.playingPreferences?.sportYouLike || "-"}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Sport you like</Text>
            <Text style={styles.detailValue}>
              {data?.playingPreferences?.sportYouLike || "-"}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Feedback</Text>
            <Text style={styles.detailValue}>
              {data?.feedback?.feedback || "-"}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Logout"
          onPress={handleLogout}
          loading={logoutLoading}
          variant="secondary"
          style={styles.logoutButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2D2D2D",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  detailsContainer: {
    gap: 24,
  },
  detailRow: {
    gap: 8,
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  detailValue: {
    fontSize: 16,
    color: "#CCCCCC",
    lineHeight: 24,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: "#2D2D2D",
  },
  logoutButton: {
    width: "100%",
  },
});
