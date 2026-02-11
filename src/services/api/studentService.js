import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const studentService = {
  getAll: (params) => api.get(API_ENDPOINTS.STUDENTS, { params }),
  getById: (id) => api.get(API_ENDPOINTS.STUDENT_BY_ID(id)),
  create: (data) => api.post(API_ENDPOINTS.STUDENTS, data),
  update: (id, data) => api.put(API_ENDPOINTS.STUDENT_BY_ID(id), data),
  delete: (id) => api.delete(API_ENDPOINTS.STUDENT_BY_ID(id)),
  getAttendance: (id, params) => api.get(API_ENDPOINTS.STUDENT_ATTENDANCE(id), { params }),
  getResults: (id, params) => api.get(API_ENDPOINTS.STUDENT_RESULTS(id), { params }),
};

export default studentService;
