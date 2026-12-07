const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = 'token';

let onUnauthorized = null;

export const setOnUnauthorized = (handler) => {
  onUnauthorized = handler;
};

export const apiFetch = async (path, { method = 'GET', body } = {}) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = {};

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401 && token) {
    localStorage.removeItem(TOKEN_KEY);
    onUnauthorized?.();
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || 'Error inesperado');
    error.status = response.status;
    throw error;
  }

  return data;
};
