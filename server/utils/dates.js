const TIME_ZONE = 'Europe/Madrid';

// Devuelve la fecha de hoy en España con el formato YYYY-MM-DD
const getToday = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());

// Una orden está atrasada si su fecha ya ha pasado y no está completada
const isOrderOverdue = (order) =>
  order.status !== 'completed' && order.scheduledDate < getToday();

module.exports = { getToday, isOrderOverdue };
