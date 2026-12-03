const mongoose = require('mongoose');
const {
  ForeignKeyConstraintError,
  UniqueConstraintError,
  ValidationError: SequelizeValidationError,
} = require('sequelize');

const toFieldErrors = (errors) =>
  errors.map((error) => ({ field: error.path, message: error.message }));

const getKnownError = (err) => {
  if (err instanceof UniqueConstraintError) {
    return {
      status: 409,
      message: 'Ya existe un registro con ese valor',
      errors: toFieldErrors(err.errors),
    };
  }

  if (err instanceof SequelizeValidationError) {
    return {
      status: 400,
      message: 'Datos no válidos',
      errors: toFieldErrors(err.errors),
    };
  }

  if (err instanceof ForeignKeyConstraintError) {
    return {
      status: 409,
      message: 'La operación afecta a datos relacionados',
    };
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return {
      status: 400,
      message: 'Datos no válidos',
      errors: toFieldErrors(Object.values(err.errors)),
    };
  }

  if (err instanceof mongoose.Error.CastError) {
    return { status: 400, message: 'Identificador no válido' };
  }

  if (err.code === 11000) {
    return { status: 409, message: 'Ya existe un registro con ese valor' };
  }

  return null;
};

const notFound = (req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const knownError = getKnownError(err);

  if (knownError) {
    const { status, ...body } = knownError;
    return res.status(status).json(body);
  }

  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
  }

  const message = status >= 500 ? 'Error interno del servidor' : err.message;
  const body = { message };

  if (status < 500 && err.errors) {
    body.errors = err.errors;
  }

  res.status(status).json(body);
};

module.exports = { notFound, errorHandler };
