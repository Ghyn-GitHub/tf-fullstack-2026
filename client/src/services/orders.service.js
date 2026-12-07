import { apiFetch } from './api';

const BASE_PATH = '/work-orders';

export const getOrderById = (id) => apiFetch(`${BASE_PATH}/${id}`);

export const createOrder = (order) =>
  apiFetch(BASE_PATH, { method: 'POST', body: order });

export const updateOrder = (id, order) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'PUT', body: order });

export const startOrder = (id) =>
  apiFetch(`${BASE_PATH}/${id}/start`, { method: 'PATCH' });

export const deleteOrder = (id) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'DELETE' });

export const getOrderTemplate = (id) => apiFetch(`${BASE_PATH}/${id}/template`);

export const registerReport = (id, report) =>
  apiFetch(`${BASE_PATH}/${id}/report`, { method: 'POST', body: report });

export const getReport = (id) => apiFetch(`${BASE_PATH}/${id}/report`);
