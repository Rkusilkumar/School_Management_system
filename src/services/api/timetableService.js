import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const timetableService = {
  getAll: (params) => api.get(API_ENDPOINTS.TIMETABLE, { params }),
  getByClass: (classId) => api.get(API_ENDPOINTS.TIMETABLE_BY_CLASS(classId)),
  create: (data) => api.post(API_ENDPOINTS.TIMETABLE, data),
};

export default timetableService;
