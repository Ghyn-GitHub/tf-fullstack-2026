const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sqlDB');

const Elevator = sequelize.define(
  'Elevator',
  {
    buildingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(8),
      allowNull: false,
      unique: true,
      validate: { is: /^ASC-\d{4}$/ },
    },
    type: {
      type: DataTypes.ENUM('electric', 'hydraulic'),
      allowNull: false,
      validate: { isIn: [['electric', 'hydraulic']] },
    },
    manufacturer: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
  },
  {
    tableName: 'elevators',
    underscored: true,
  },
);

module.exports = Elevator;
