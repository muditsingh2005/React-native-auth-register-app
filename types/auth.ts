export interface SendOtpRequest {
  mobile: string;
}

export interface SendOtpResponse {
  success?: boolean;
  status?: string;
  message?: string;
  msg?: string;
}

export interface VerifyOtpRequest {
  mobile: string;
  otp: string;
}

export interface VerifyOtpResponse {
  success?: boolean;
  status?: string;
  message?: string;
  msg?: string;
  token?: string;
}

export interface ApiError {
  message: string;
  code?: string;
}
