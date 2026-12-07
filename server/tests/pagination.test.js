const { getPagination, formatPage } = require('../utils/pagination');

describe('getPagination', () => {
  test('usa página 1 y 10 resultados si no vienen en la URL', () => {
    expect(getPagination({})).toEqual({ page: 1, limit: 10, offset: 0 });
  });

  test('calcula el offset a partir de la página y el límite', () => {
    const result = getPagination({ page: '3', limit: '20' });

    expect(result).toEqual({ page: 3, limit: 20, offset: 40 });
  });

  test('no deja pedir más de 50 resultados por página', () => {
    const { limit } = getPagination({ limit: '100' });

    expect(limit).toBe(50);
  });

  test('usa los valores por defecto si llegan valores no válidos', () => {
    expect(getPagination({ page: '-2', limit: 'abc' })).toEqual({
      page: 1,
      limit: 10,
      offset: 0,
    });
    expect(getPagination({ page: '0', limit: '0' })).toEqual({
      page: 1,
      limit: 10,
      offset: 0,
    });
  });
});

describe('formatPage', () => {
  test('devuelve los datos y calcula el total de páginas', () => {
    const rows = [{ id: 11 }, { id: 12 }];

    const result = formatPage({ count: 25, rows }, { page: 2, limit: 10 });

    expect(result).toEqual({
      data: rows,
      pagination: { page: 2, limit: 10, total: 25, totalPages: 3 },
    });
  });

  test('devuelve 0 páginas si no hay resultados', () => {
    const result = formatPage({ count: 0, rows: [] }, { page: 1, limit: 10 });

    expect(result.pagination.totalPages).toBe(0);
  });
});
