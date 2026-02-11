import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const attendanceService = {
  getAll: (params) => api.get(API_ENDPOINTS.ATTENDANCE, { params }),
  getByClass: (classId, params) => api.get(API_ENDPOINTS.ATTENDANCE_BY_CLASS(classId), { params }),
  mark: (data) => api.post(API_ENDPOINTS.ATTENDANCE_MARK, data),
};

export default attendanceService;
