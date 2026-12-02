const bcrypt = require('bcryptjs');
const { User } = require('../models/sql');
const HttpError = require('../utils/HttpError');
const { signToken } = require('../utils/token');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const login = async (req, res) => {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !EMAIL_REGEX.test(email.trim()) ||
    password.length === 0
  ) {
    throw new HttpError(400, 'Introduce un email y una contraseña válidos');
  }

  const user = await User.scope('withPassword').findOne({
    where: { email: email.trim().toLowerCase() },
  });

  const isValid =
    user &&
    user.isActive &&
    user.role === 'admin' &&
    user.passwordHash &&
    (await bcrypt.compare(password, user.passwordHash));

  if (!isValid) {
    throw new HttpError(401, 'Credenciales incorrectas');
  }

  res.status(200).json({
    token: signToken(user),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

const getMe = (req, res) => {
  const { id, name, email, role } = req.user;
  res.status(200).json({ user: { id, name, email, role } });
};

module.exports = { login, getMe };
