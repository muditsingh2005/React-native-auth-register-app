import type { SendOtpResponse, VerifyOtpResponse } from "@/types/auth";
import { apiClient } from "./config";

export const authApi = {
  async sendOtp(mobile: string): Promise<SendOtpResponse> {
    const response = await apiClient.post<SendOtpResponse>("/sendOtp", {
      mobile,
    });
    return response.data;
  },

  async resendOtp(mobile: string): Promise<SendOtpResponse> {
    const response = await apiClient.post<SendOtpResponse>(
      `/resendOtp?mobile=${mobile}`
    );
    return response.data;
  },

  async verifyOtp(mobile: string, otp: string): Promise<VerifyOtpResponse> {
    const response = await apiClient.post<VerifyOtpResponse>(
      `/verifyOtp?mobile=${mobile}&otp=${otp}`
    );
    return response.data;
  },
};
