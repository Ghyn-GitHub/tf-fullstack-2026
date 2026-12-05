export const ELEVATOR_TYPE_LABELS = {
  electric: 'Eléctrico',
  hydraulic: 'Hidráulico',
};

export const toOptions = (labels) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));
