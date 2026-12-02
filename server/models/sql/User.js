const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sqlDB');

const User = sequelize.define(
  'User',
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
      set(value) {
        this.setDataValue(
          'email',
          typeof value === 'string' ? value.trim().toLowerCase() : value,
        );
      },
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    role: {
      type: DataTypes.ENUM('admin', 'technician'),
      allowNull: false,
      defaultValue: 'technician',
      validate: { isIn: [['admin', 'technician']] },
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: 'users',
    underscored: true,
    defaultScope: {
      attributes: { exclude: ['passwordHash'] },
    },
    scopes: {
      withPassword: {
        attributes: { include: ['passwordHash'] },
      },
    },
    validate: {
      adminHasPassword() {
        const isMissing = this.isNewRecord
          ? !this.passwordHash
          : this.passwordHash === null;

        if (this.role === 'admin' && isMissing) {
          throw new Error('Un administrador necesita una contraseña');
        }
      },
    },
  },
);

module.exports = User;
