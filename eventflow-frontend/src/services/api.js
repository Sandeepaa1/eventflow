import axios from 'axios';

// Ready to connect directly to Spring Boot REST API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Automatically attach JWT token (from Spring Security) to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('eventflow_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Centralized response error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('eventflow_token');
      localStorage.removeItem('eventflow_user');
    }
    return Promise.reject(error);
  }
);

export const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true';

export default api;
