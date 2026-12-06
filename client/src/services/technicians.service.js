import { apiFetch } from './api';

const BASE_PATH = '/technicians';

export const getActiveTechnicians = () =>
  apiFetch(`${BASE_PATH}?active=true&limit=50`).then(
    (response) => response.data,
  );

export const getTechnicianById = (id) => apiFetch(`${BASE_PATH}/${id}`);

export const createTechnician = (technician) =>
  apiFetch(BASE_PATH, { method: 'POST', body: technician });

export const updateTechnician = (id, technician) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'PUT', body: technician });

export const deleteTechnician = (id) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'DELETE' });
