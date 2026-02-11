import axios from 'axios';
import env from '@config/env';
import { getToken, removeToken } from '@utils/token';
import toast from 'react-hot-toast';

const axiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: env.API_TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const { response } = error;
    if (!response) { toast.error('Network error. Please check your connection.'); return Promise.reject(error); }
    switch (response.status) {
      case 401: removeToken(); window.location.href = '/login'; toast.error('Session expired.'); break;
      case 403: toast.error('Permission denied.'); break;
      case 404: toast.error('Resource not found.'); break;
      case 422: break;
      case 500: toast.error('Server error. Please try again.'); break;
      default: toast.error(response.data?.message || 'Something went wrong.');
    }
    return Promise.reject(response.data || error);
  }
);

export default axiosInstance;
