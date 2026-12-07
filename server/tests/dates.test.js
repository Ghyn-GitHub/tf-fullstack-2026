const { getToday, isOrderOverdue } = require('../utils/dates');

// Congela el reloj en una fecha y hora concretas (en UTC)
const setNow = (isoDate) => {
  jest.useFakeTimers({ now: new Date(isoDate) });
};

afterEach(() => {
  jest.useRealTimers();
});

describe('getToday', () => {
  test('devuelve la fecha de hoy con el formato YYYY-MM-DD', () => {
    setNow('2026-12-07T10:00:00Z');

    expect(getToday()).toBe('2026-12-07');
  });

  test('usa la hora de España y no la UTC', () => {
    // 23:30 en UTC son las 00:30 del día siguiente en España
    setNow('2026-12-07T23:30:00Z');

    expect(getToday()).toBe('2026-12-08');
  });
});

describe('isOrderOverdue', () => {
  beforeEach(() => {
    setNow('2026-12-07T10:00:00Z');
  });

  test('está atrasada si la fecha ya pasó y no está completada', () => {
    const order = { status: 'pending', scheduledDate: '2026-12-06' };

    expect(isOrderOverdue(order)).toBe(true);
  });

  test('no está atrasada si la fecha es hoy', () => {
    const order = { status: 'in_progress', scheduledDate: '2026-12-07' };

    expect(isOrderOverdue(order)).toBe(false);
  });

  test('no está atrasada si ya está completada', () => {
    const order = { status: 'completed', scheduledDate: '2026-12-01' };

    expect(isOrderOverdue(order)).toBe(false);
  });
});
