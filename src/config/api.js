import axios from 'axios';

// ===============================
// Base URL configuration
// ===============================
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// ===============================
// Create Axios instance
// ===============================
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// ===============================
// Request Interceptor
// ===============================
apiClient.interceptors.request.use(
  (config) => {
    // You can modify request config here (e.g., add auth token)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ===============================
// Response Interceptor
// ===============================
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const errorMessage =
      error.response?.data?.message || error.message || 'An error occurred';
    console.error('API Error:', errorMessage);
    return Promise.reject(error.response?.data || error);
  }
);

// ===============================
// Export
// ===============================
export { apiClient, BASE_URL };
