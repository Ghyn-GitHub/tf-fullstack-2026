import { apiFetch } from './api';

const BASE_PATH = '/elevators';

export const getElevatorById = (id) => apiFetch(`${BASE_PATH}/${id}`);

export const createElevator = (elevator) =>
  apiFetch(BASE_PATH, { method: 'POST', body: elevator });

export const updateElevator = (id, elevator) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'PUT', body: elevator });

export const deleteElevator = (id) =>
  apiFetch(`${BASE_PATH}/${id}`, { method: 'DELETE' });
