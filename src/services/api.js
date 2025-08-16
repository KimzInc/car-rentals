import axios from "axios";
//import { logoutUser, refreshToken } from "./authService";

import { logoutUser } from "./authService";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If unauthorized and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      /*
      try {
        // Attempt to refresh token
        const refreshed = await refreshToken();
        if (refreshed) {
          // Retry the original request with new token
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
      }
*/
      // If refresh fails, logout user
      logoutUser();
      window.location.href = "/login?session_expired=true";
    }

    return Promise.reject(error);
  }
);

export default api;
