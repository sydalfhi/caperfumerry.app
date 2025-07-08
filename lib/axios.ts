import axios from 'axios';

export const API_VERSION = '/restapi_android/v1';

const api = axios.create({
  baseURL: 'http://cadev.salfasoft.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'X-Username': 'ca_kasir_user',
    'X-Password': 'ca_kasir_password',
  },
});

// Optional: Add request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    // const token = await getToken(); // jika menggunakan auth
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Add response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      console.error('Request timeout');
    }
    return Promise.reject(error);
  }
);

export default api;