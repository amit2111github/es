import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',

  headers: {
    'Content-Type': 'application/json',
  },
});

export const createProduct = (data) => api.post('/product', data);
export const getAutoSuggestions = (term) => api.get(`/auto-suggestion/${term}`);
export const searchProducts = (term) =>
  api.get(`/search`, { params: { term } });

export default api;
