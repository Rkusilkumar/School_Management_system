import api from './axiosInstance';
import { API_ENDPOINTS } from '@constants/api';

const feeService = {
  getAll: (params) => api.get(API_ENDPOINTS.FEES, { params }),
  getById: (id) => api.get(API_ENDPOINTS.FEE_BY_ID(id)),
  create: (data) => api.post(API_ENDPOINTS.FEES, data),
  makePayment: (data) => api.post(API_ENDPOINTS.FEE_PAYMENT, data),
};

export default feeService;
