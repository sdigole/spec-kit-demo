import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standard RFC 7807 error processing could be added here
    const { response } = error;
    if (response && response.data) {
      console.error(
        'API Error:',
        response.data.detail || response.data.title || 'Unknown error',
      );
    } else {
      console.error('Network Error:', error.message);
    }
    return Promise.reject(error);
  },
);

export default apiClient;
