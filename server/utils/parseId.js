const HttpError = require('./HttpError');

const parseId = (value) => {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1) {
    throw new HttpError(400, 'Identificador no válido');
  }

  return id;
};

module.exports = parseId;
