const { JsonWebTokenError } = require('jsonwebtoken');
const { User } = require('../models/sql');
const HttpError = require('../utils/HttpError');
const { verifyToken } = require('../utils/token');

const requireAdmin = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'Necesitas iniciar sesión');
  }

  let payload;

  try {
    payload = verifyToken(token);
  } catch (error) {
    if (error instanceof JsonWebTokenError) {
      throw new HttpError(401, 'Sesión no válida o caducada');
    }

    throw error;
  }

  const user = await User.findByPk(payload.sub);

  if (!user || !user.isActive) {
    throw new HttpError(401, 'Sesión no válida o caducada');
  }

  if (user.role !== 'admin') {
    throw new HttpError(403, 'No tienes permiso para realizar esta acción');
  }

  req.user = user;
  next();
};

module.exports = { requireAdmin };
