import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  register: (username, email, password) => apiClient.post('/auth/register', { username, email, password }),
  login: (username, password) => apiClient.post('/auth/login', { username, password }),
  me: () => apiClient.get('/auth/me'),
  logout: () => apiClient.post('/auth/logout'),
};

export const farmerService = {
  getAll: () => apiClient.get('/farmer'),
  create: (farmer) => apiClient.post('/farmer', farmer),
};

export const cooperativeService = {
  getAll: () => apiClient.get('/cooperative'),
  create: (cooperative) => apiClient.post('/cooperative', cooperative),
};

export const deliveryService = {
  getAll: () => apiClient.get('/delivery'),
  getById: (id) => apiClient.get(`/delivery/${id}`),
  create: (delivery) => apiClient.post('/delivery', delivery),
  update: (id, delivery) => apiClient.put(`/delivery/${id}`, delivery),
  delete: (id) => apiClient.delete(`/delivery/${id}`),
  getReport: (month = '') => apiClient.get('/delivery/report/monthly', { params: month ? { month } : {} }),
};

export default apiClient;
