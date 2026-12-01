const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sqlDB');

const WorkOrder = sequelize.define(
  'WorkOrder',
  {
    elevatorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    technicianId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('preventive', 'breakdown'),
      allowNull: false,
      validate: { isIn: [['preventive', 'breakdown']] },
    },
    status: {
      type: DataTypes.ENUM('pending', 'in_progress', 'completed'),
      allowNull: false,
      defaultValue: 'pending',
      validate: { isIn: [['pending', 'in_progress', 'completed']] },
    },
    scheduledDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: { isDate: true },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: true },
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'work_orders',
    underscored: true,
    validate: {
      startedOrderHasTechnician() {
        if (this.status !== 'pending' && !this.technicianId) {
          throw new Error('Una orden iniciada necesita un técnico');
        }
      },
      completedAtMatchesStatus() {
        const isCompleted = this.status === 'completed';

        if (isCompleted !== Boolean(this.completedAt)) {
          throw new Error(
            'Solo las órdenes completadas deben tener fecha de finalización',
          );
        }
      },
    },
  },
);

module.exports = WorkOrder;
