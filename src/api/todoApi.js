import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Barcha todolarni olish
export const getTodos = () => api.get('/todos/');

// Bitta todoni olish
export const getTodo = (id) => api.get(`/todos/${id}/`);

// Yangi todo yaratish
export const createTodo = (data) => api.post('/todos/', data);

// Todoni to'liq yangilash
export const updateTodo = (id, data) => api.put(`/todos/${id}/`, data);

// Todoni qisman yangilash
export const patchTodo = (id, data) => api.patch(`/todos/${id}/`, data);

// Todoni o'chirish
export const deleteTodo = (id) => api.delete(`/todos/${id}/`);

// Completed holatini toggle qilish
export const toggleTodo = (id) => api.patch(`/todos/${id}/toggle/`);
