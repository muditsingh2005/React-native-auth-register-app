import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="mobile-input" />
      <Stack.Screen name="otp-verify" />
    </Stack>
  );
}
