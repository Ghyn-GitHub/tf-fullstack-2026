export const formatDate = (isoDate) => {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
};

export const formatDateTime = (isoDateTime) =>
  new Date(isoDateTime).toLocaleString('es-ES', {
    dateStyle: 'short',
    timeStyle: 'short',
  });
