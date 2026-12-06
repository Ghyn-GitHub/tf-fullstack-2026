export const ELEVATOR_TYPE_LABELS = {
  electric: 'Eléctrico',
  hydraulic: 'Hidráulico',
};

export const ORDER_TYPE_LABELS = {
  preventive: 'Preventiva',
  breakdown: 'Avería',
};

export const ORDER_STATUS_LABELS = {
  pending: 'Pendiente',
  in_progress: 'En curso',
  completed: 'Completada',
};

export const toOptions = (labels) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));
