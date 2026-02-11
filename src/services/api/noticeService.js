import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const noticeService = {
  getAll: (params) => api.get(API_ENDPOINTS.NOTICES, { params }),
  getById: (id) => api.get(API_ENDPOINTS.NOTICE_BY_ID(id)),
  create: (data) => api.post(API_ENDPOINTS.NOTICES, data),
  update: (id, data) => api.put(API_ENDPOINTS.NOTICE_BY_ID(id), data),
  delete: (id) => api.delete(API_ENDPOINTS.NOTICE_BY_ID(id)),
};

export default noticeService;
