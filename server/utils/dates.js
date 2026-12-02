const TIME_ZONE = 'Europe/Madrid';

// Devuelve la fecha de hoy en España con el formato YYYY-MM-DD
const getToday = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());

module.exports = { getToday };
