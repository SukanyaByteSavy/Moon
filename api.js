import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

// Code Snippet API
export const codeSnippetAPI = {
  submitCode: (codeData) => api.post('/snippets', codeData),
  getMySnippets: () => api.get('/snippets/my'),
  getSnippetById: (id) => api.get(`/snippets/${id}`),
  deleteSnippet: (id) => api.delete(`/snippets/${id}`),
};

// Code Review API
export const reviewAPI = {
  getReviewsForSnippet: (snippetId) => api.get(`/reviews/snippet/${snippetId}`),
  requestReview: (snippetId, reviewType) => api.post(`/reviews/${snippetId}`, { reviewType }),
};

export default api;
