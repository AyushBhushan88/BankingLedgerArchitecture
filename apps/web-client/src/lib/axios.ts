import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Request: Attach Token
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response: Handle Expiry (401)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the server says "Unauthorized" (Token expired or invalid)
    if (error.response?.status === 401) {
      // 1. Wipe local state
      useAuthStore.getState().logout();
      
      // 2. Force redirect to login
      // Note: We use window.location because we can't easily access React Router outside a component
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;