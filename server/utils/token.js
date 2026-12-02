const jwt = require('jsonwebtoken');

const getJwtSecret = () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('Falta la variable JWT_SECRET');
  }

  return process.env.JWT_SECRET;
};

const signToken = (user) =>
  jwt.sign({ role: user.role }, getJwtSecret(), {
    subject: String(user.id),
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  });

const verifyToken = (token) =>
  jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] });

module.exports = { signToken, verifyToken };
