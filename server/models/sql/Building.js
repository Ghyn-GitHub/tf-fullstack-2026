const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sqlDB');

const Building = sequelize.define(
  'Building',
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    postalCode: {
      type: DataTypes.STRING(5),
      allowNull: false,
      validate: { is: /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/ },
    },
    contactName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    contactPhone: {
      type: DataTypes.STRING(9),
      allowNull: false,
      validate: { is: /^[6-9]\d{8}$/ },
    },
  },
  {
    tableName: 'buildings',
    underscored: true,
  },
);

module.exports = Building;
