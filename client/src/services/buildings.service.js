import { apiFetch } from './api';

const BASE_PATH = '/buildings';

export const getBuildingById = (id) => apiFetch(`${BASE_PATH}/${id}`);

export const createBuilding = (building) =>
  apiFetch(BASE_PATH, { method: 'POST', body: building });

export const updateBuilding = (id, building) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'PUT', body: building });

export const deleteBuilding = (id) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'DELETE' });
