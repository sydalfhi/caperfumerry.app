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

export default api;
