import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Log API configuration on client side (for debugging)
if (typeof window !== 'undefined') {
  console.log('🔧 API Configuration:', {
    apiUrl: API_URL,
    envVarSet: !!process.env.NEXT_PUBLIC_API_URL,
    isLocalhost: API_URL.includes('localhost') || API_URL.includes('127.0.0.1'),
  });
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  // Increase timeout for chat requests (LLM calls can take longer)
  if (config.url?.includes('/chat') && !config.url?.includes('/chat/search')) {
    config.timeout = 60000; // 60 seconds for chat requests
  }
  // Increase timeout for admin requests (can be slow with many users)
  if (config.url?.includes('/admin')) {
    config.timeout = 30000; // 30 seconds for admin requests
  }
  return config;
});

// Handle token expiration and network errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't redirect on login endpoint - let the login page handle it
    const isLoginEndpoint = error.config?.url?.includes('/auth/login');
    
    if (error.response?.status === 401 && !isLoginEndpoint) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        // Only redirect if not already on login page
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    
    // Log network errors with helpful debugging info
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      console.error('🌐 Network Error Details:', {
        message: error.message,
        code: error.code,
        url: error.config?.url,
        baseURL: error.config?.baseURL,
        fullURL: error.config?.baseURL ? `${error.config.baseURL}${error.config.url}` : error.config?.url,
        apiUrl: API_URL,
        timestamp: new Date().toISOString(),
      });
      console.error('💡 Troubleshooting:', {
        'Is backend running?': 'Check if backend is accessible',
        'API URL configured?': API_URL !== 'http://localhost:5000/api' ? 'Yes' : 'No - using default localhost',
        'Environment variable': process.env.NEXT_PUBLIC_API_URL || 'NOT SET - using default',
      });
    }
    
    return Promise.reject(error);
  }
);

export default api;
