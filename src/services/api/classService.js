import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const classService = {
  getAll: (params) => api.get(API_ENDPOINTS.CLASSES, { params }),
  getById: (id) => api.get(API_ENDPOINTS.CLASS_BY_ID(id)),
  create: (data) => api.post(API_ENDPOINTS.CLASSES, data),
  update: (id, data) => api.put(API_ENDPOINTS.CLASS_BY_ID(id), data),
  delete: (id) => api.delete(API_ENDPOINTS.CLASS_BY_ID(id)),
  getStudents: (id) => api.get(API_ENDPOINTS.CLASS_STUDENTS(id)),
};

export default classService;
