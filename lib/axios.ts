import axios from "axios";

export const API_VERSION = "/restapi_android/v1";

const api = axios.create({
  baseURL: "https://cadev.salfasoft.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    // 'X-Username': 'ca_kasir_user',
    // 'X-Password': 'ca_kasir_password',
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
    // console.error('API ERROR', error.message);
    if (error.response) {
      // console.error('Status:', error.response.status);
      // console.error('Data:', error.response.data);
    } else if (error.request) {
      // console.error('No response received:', error.request);
    }
    return Promise.reject(error);
  }
);

export default api;
