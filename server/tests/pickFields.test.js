const pickFields = require('../utils/pickFields');

describe('pickFields', () => {
  test('copia solo los campos permitidos', () => {
    const body = { name: 'Torre Sol', id: 99, role: 'admin' };

    const result = pickFields(body, ['name', 'address']);

    expect(result).toEqual({ name: 'Torre Sol' });
  });

  test('quita los espacios de los extremos en los textos', () => {
    const body = { name: '  Torre Sol  ', address: ' Calle Mayor 1 ' };

    const result = pickFields(body, ['name', 'address']);

    expect(result).toEqual({ name: 'Torre Sol', address: 'Calle Mayor 1' });
  });

  test('mantiene los valores que no son texto, incluido null', () => {
    const body = { floors: 12, isActive: false, notes: null };

    const result = pickFields(body, ['floors', 'isActive', 'notes']);

    expect(result).toEqual({ floors: 12, isActive: false, notes: null });
  });

  test('devuelve un objeto vacío si no hay body', () => {
    expect(pickFields(undefined, ['name'])).toEqual({});
  });
});
