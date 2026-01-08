import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#2D2D2D" },
      }}
    >
      <Stack.Screen name="personal-details" />
      <Stack.Screen name="playing-preferences" />
      <Stack.Screen name="feedback" />
      <Stack.Screen name="details-summary" />
    </Stack>
  );
}
