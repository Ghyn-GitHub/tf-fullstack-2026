const TYPE_MESSAGES = {
  boolean: 'Tiene que ser sí o no',
  number: 'Tiene que ser un número',
  text: 'Tiene que ser un texto de 1000 caracteres como máximo',
  select: 'Tiene que ser una de las opciones de la plantilla',
};

const isValidAnswer = (field, value) => {
  switch (field.type) {
    case 'boolean':
      return typeof value === 'boolean';
    case 'number':
      return typeof value === 'number' && Number.isFinite(value);
    case 'text':
      return typeof value === 'string' && value.length <= 1000;
    case 'select':
      return field.options.includes(value);
    default:
      return false;
  }
};

// Comprueba las respuestas con las preguntas de la plantilla
const validateAnswers = (fields, answers) => {
  if (
    typeof answers !== 'object' ||
    answers === null ||
    Array.isArray(answers)
  ) {
    return {
      errors: [
        {
          field: 'answers',
          message: 'Las respuestas tienen que ser un objeto',
        },
      ],
      cleanAnswers: {},
    };
  }

  const errors = [];
  const cleanAnswers = {};
  const validKeys = fields.map((field) => field.key);

  for (const key of Object.keys(answers)) {
    if (!validKeys.includes(key)) {
      errors.push({
        field: key,
        message: 'No es una pregunta de la plantilla',
      });
    }
  }

  for (const field of fields) {
    const rawValue = answers[field.key];
    const value = typeof rawValue === 'string' ? rawValue.trim() : rawValue;
    const isEmpty = value === undefined || value === null || value === '';

    if (isEmpty) {
      if (field.required) {
        errors.push({
          field: field.key,
          message: 'Esta pregunta es obligatoria',
        });
      }
      continue;
    }

    if (!isValidAnswer(field, value)) {
      errors.push({ field: field.key, message: TYPE_MESSAGES[field.type] });
      continue;
    }

    cleanAnswers[field.key] = value;
  }

  return { errors, cleanAnswers };
};

module.exports = validateAnswers;
