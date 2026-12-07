const parseId = require('../utils/parseId');
const HttpError = require('../utils/HttpError');

// Ejecuta la función y devuelve el error que lanza
const getError = (fn) => {
  try {
    fn();
  } catch (error) {
    return error;
  }
};

describe('parseId', () => {
  test('convierte un id válido de la URL en número', () => {
    expect(parseId('5')).toBe(5);
  });

  test.each(['abc', '0', '-3', '1.5', ''])(
    'lanza un error si el id es "%s"',
    (value) => {
      expect(() => parseId(value)).toThrow(HttpError);
    },
  );

  test('el error tiene estado 400 y un mensaje claro', () => {
    const error = getError(() => parseId('abc'));

    expect(error.status).toBe(400);
    expect(error.message).toBe('Identificador no válido');
  });
});
