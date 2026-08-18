import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Response interceptor for centralized error formatting
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      message:
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "An unexpected network error occurred",
      status: error.response?.status || 500,
    };
    return Promise.reject(customError);
  }
);

export default axiosInstance;
