const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.errors?.[0]?.message || 'Something went wrong');
  }

  return data;
};

export const authApi = {
  register: (data: any) => apiCall('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: any) => apiCall('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
};

export const transactionApi = {
  getAll: (params?: any) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/transactions${query ? `?${query}` : ''}`);
  },
  create: (data: any) => apiCall('/transactions', { method: 'POST', body: JSON.stringify(data) }),
  getById: (id: string) => apiCall(`/transactions/${id}`),
  update: (id: string, data: any) => apiCall(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiCall(`/transactions/${id}`, { method: 'DELETE' }),
  getStats: (params?: any) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/transactions/stats${query ? `?${query}` : ''}`);
  },
};

export const categoryApi = {
  getAll: () => apiCall('/categories'),
  create: (data: any) => apiCall('/categories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => apiCall(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiCall(`/categories/${id}`, { method: 'DELETE' }),
};
