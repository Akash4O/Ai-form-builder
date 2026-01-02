import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const formAPI = {
  getAllForms: () => api.get('/forms'),
  getForm: (id) => api.get(`/forms/${id}`),
  createForm: (data) => api.post('/forms', data),
  updateForm: (id, data) => api.put(`/forms/${id}`, data),
  deleteForm: (id) => api.delete(`/forms/${id}`),
  generateFields: (purpose) => api.post('/forms/ai/generate', { purpose }),
  improveQuestion: (question, fieldType) => api.post('/forms/ai/improve-question', { question, fieldType }),
  suggestFieldType: (question) => api.post('/forms/ai/suggest-type', { question })
};

export const responseAPI = {
  submitResponse: (data) => api.post('/responses', data),
  getFormResponses: (formId) => api.get(`/responses/form/${formId}`),
  getAnalytics: (formId) => api.get(`/responses/analytics/${formId}`),
  deleteResponse: (id) => api.delete(`/responses/${id}`)
};

export default api;
