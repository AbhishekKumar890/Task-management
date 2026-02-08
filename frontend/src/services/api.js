import axios from 'axios';

const API_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  register: (email, password, role) => api.post('/api/auth/register', { email, password, role }),
  getMe: () => api.get('/api/auth/me')
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/api/users'),
  create: (email, password, role) => api.post('/api/users', { email, password, role })
};

// Stages API
export const stagesAPI = {
  getAll: () => api.get('/api/stages'),
  create: (name, order) => api.post('/api/stages', { name, order }),
  update: (id, data) => api.put(`/api/stages/${id}`, data)
};

// Tasks API
export const tasksAPI = {
  getAll: () => api.get('/api/tasks'),
  create: (title, description, stageId, assignedTo) =>
    api.post('/api/tasks', { title, description, stageId, assignedTo }),
  updateStage: (id, stageId) => api.put(`/api/tasks/${id}/stage`, { stageId })
};

// Notifications API
export const notificationsAPI = {
  getAll: () => api.get('/api/notifications'),
  markAsRead: (id) => api.put(`/api/notifications/${id}/read`)
};

export default api;
