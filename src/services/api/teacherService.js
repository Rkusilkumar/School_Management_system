import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const teacherService = {
  getAll: (params) => api.get(API_ENDPOINTS.TEACHERS, { params }),
  getById: (id) => api.get(API_ENDPOINTS.TEACHER_BY_ID(id)),
  create: (data) => api.post(API_ENDPOINTS.TEACHERS, data),
  update: (id, data) => api.put(API_ENDPOINTS.TEACHER_BY_ID(id), data),
  delete: (id) => api.delete(API_ENDPOINTS.TEACHER_BY_ID(id)),
  getClasses: (id) => api.get(API_ENDPOINTS.TEACHER_CLASSES(id)),
};

export default teacherService;
