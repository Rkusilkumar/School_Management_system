import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const examService = {
  getAll: (params) => api.get(API_ENDPOINTS.EXAMS, { params }),
  getById: (id) => api.get(API_ENDPOINTS.EXAM_BY_ID(id)),
  create: (data) => api.post(API_ENDPOINTS.EXAMS, data),
  update: (id, data) => api.put(API_ENDPOINTS.EXAM_BY_ID(id), data),
  delete: (id) => api.delete(API_ENDPOINTS.EXAM_BY_ID(id)),
  getResults: (examId) => api.get(API_ENDPOINTS.EXAM_RESULTS(examId)),
};

export default examService;
