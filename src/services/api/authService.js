import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const authService = {
  login: (credentials) => api.post(API_ENDPOINTS.LOGIN, credentials),
  logout: () => api.post(API_ENDPOINTS.LOGOUT),
  getMe: () => api.get(API_ENDPOINTS.ME),
  refreshToken: () => api.post(API_ENDPOINTS.REFRESH_TOKEN),
  forgotPassword: (email) => api.post(API_ENDPOINTS.FORGOT_PASSWORD, { email }),
  resetPassword: (data) => api.post(API_ENDPOINTS.RESET_PASSWORD, data),
};

export default authService;
