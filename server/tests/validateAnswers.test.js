const validateAnswers = require('../utils/validateAnswers');

const fields = [
  { key: 'doorsOk', type: 'boolean', required: true },
  { key: 'speed', type: 'number', required: true },
  { key: 'notes', type: 'text', required: false },
  {
    key: 'state',
    type: 'select',
    required: true,
    options: ['ok', 'warning', 'fail'],
  },
];

describe('validateAnswers', () => {
  test('acepta respuestas válidas y quita los espacios del texto', () => {
    const answers = {
      doorsOk: true,
      speed: 1.5,
      notes: '  todo bien  ',
      state: 'ok',
    };

    const { errors, cleanAnswers } = validateAnswers(fields, answers);

    expect(errors).toEqual([]);
    expect(cleanAnswers).toEqual({
      doorsOk: true,
      speed: 1.5,
      notes: 'todo bien',
      state: 'ok',
    });
  });

  test('da error si falta una pregunta obligatoria', () => {
    const answers = { doorsOk: true, notes: 'ok', state: 'ok' }; // sin speed

    const { errors } = validateAnswers(fields, answers);

    expect(errors).toContainEqual({
      field: 'speed',
      message: 'Esta pregunta es obligatoria',
    });
  });

  test('no da error si falta una pregunta opcional', () => {
    const answers = { doorsOk: true, speed: 1.5, state: 'ok' }; // sin notes

    const { errors, cleanAnswers } = validateAnswers(fields, answers);

    expect(errors).toEqual([]);
    expect(cleanAnswers).not.toHaveProperty('notes');
  });

  test('da error si hay una respuesta que no es de la plantilla', () => {
    const answers = { doorsOk: true, speed: 1.5, state: 'ok', extra: 1 };

    const { errors } = validateAnswers(fields, answers);

    expect(errors).toContainEqual({
      field: 'extra',
      message: 'No es una pregunta de la plantilla',
    });
  });

  test('da error si una respuesta tiene el tipo incorrecto', () => {
    const answers = { doorsOk: 'sí', speed: 'rápido', state: 'roto' };

    const { errors, cleanAnswers } = validateAnswers(fields, answers);

    expect(errors).toHaveLength(3);
    expect(errors).toContainEqual({
      field: 'state',
      message: 'Tiene que ser una de las opciones de la plantilla',
    });
    expect(cleanAnswers).toEqual({});
  });
});
