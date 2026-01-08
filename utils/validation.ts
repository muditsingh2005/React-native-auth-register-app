export const validateMobile = (mobile: string): boolean => {
  // Indian mobile number: exactly 10 digits
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(mobile);
};

export const validateOtp = (otp: string): boolean => {
  // OTP: exactly 4 digits
  const otpRegex = /^\d{4}$/;
  return otpRegex.test(otp);
};

export const formatMobileNumber = (mobile: string): string => {
  // Remove any non-digit characters
  return mobile.replace(/\D/g, "").slice(0, 10);
};
