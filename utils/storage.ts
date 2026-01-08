import { OnboardingData } from "@/types/onboarding";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  AUTH_TOKEN: "@auth_token",
  MOBILE_NUMBER: "@mobile_number",
  ONBOARDING_DATA: "@onboarding_data",
  ONBOARDING_COMPLETED: "@onboarding_completed",
};

export const storage = {
  async setAuthToken(token: string): Promise<void> {
    await AsyncStorage.setItem(KEYS.AUTH_TOKEN, token);
  },

  async getAuthToken(): Promise<string | null> {
    return await AsyncStorage.getItem(KEYS.AUTH_TOKEN);
  },

  async setMobileNumber(mobile: string): Promise<void> {
    await AsyncStorage.setItem(KEYS.MOBILE_NUMBER, mobile);
  },

  async getMobileNumber(): Promise<string | null> {
    return await AsyncStorage.getItem(KEYS.MOBILE_NUMBER);
  },

  async clearAuth(): Promise<void> {
    await AsyncStorage.multiRemove([
      KEYS.AUTH_TOKEN,
      KEYS.MOBILE_NUMBER,
      KEYS.ONBOARDING_DATA,
      KEYS.ONBOARDING_COMPLETED,
    ]);
  },

  async setOnboardingData(data: OnboardingData): Promise<void> {
    await AsyncStorage.setItem(KEYS.ONBOARDING_DATA, JSON.stringify(data));
  },

  async getOnboardingData(): Promise<OnboardingData | null> {
    const data = await AsyncStorage.getItem(KEYS.ONBOARDING_DATA);
    return data ? JSON.parse(data) : null;
  },

  async setOnboardingCompleted(completed: boolean): Promise<void> {
    await AsyncStorage.setItem(
      KEYS.ONBOARDING_COMPLETED,
      JSON.stringify(completed)
    );
  },

  async isOnboardingCompleted(): Promise<boolean> {
    const completed = await AsyncStorage.getItem(KEYS.ONBOARDING_COMPLETED);
    return completed ? JSON.parse(completed) : false;
  },
};
