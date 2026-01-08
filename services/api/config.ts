import axios from "axios";
import Constants from "expo-constants";

const BASE_URL = "https://stapubox.com/trial";
const API_TOKEN = Constants.expoConfig?.extra?.apiToken;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "X-Api-Token": API_TOKEN,
  },
  timeout: 10000,
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    // Check if the response indicates an error even with 200 status
    if (
      response.data &&
      (response.data.status === false || response.data.status === "failed")
    ) {
      return Promise.reject({
        message:
          response.data.message || response.data.msg || "Operation failed",
        code: "API_ERROR",
      });
    }
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error
      const errorMessage =
        error.response.data?.message ||
        error.response.data?.error ||
        "Something went wrong";
      return Promise.reject({
        message: errorMessage,
        code: error.response.status,
      });
    } else if (error.request) {
      // Request made but no response
      return Promise.reject({
        message: "Network error. Please check your connection.",
        code: "NETWORK_ERROR",
      });
    } else {
      return Promise.reject({
        message: "An unexpected error occurred",
        code: "UNKNOWN_ERROR",
      });
    }
  }
);
