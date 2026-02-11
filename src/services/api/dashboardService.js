import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const dashboardService = {
  getAdminDashboard: () => api.get(API_ENDPOINTS.DASHBOARD_ADMIN),
  getTeacherDashboard: () => api.get(API_ENDPOINTS.DASHBOARD_TEACHER),
  getStudentDashboard: () => api.get(API_ENDPOINTS.DASHBOARD_STUDENT),
};

export default dashboardService;
