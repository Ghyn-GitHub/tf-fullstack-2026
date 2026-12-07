const Building = require('./Building');
const Elevator = require('./Elevator');
const User = require('./User');
const WorkOrder = require('./WorkOrder');

// Un edificio tiene muchos ascensores
Building.hasMany(Elevator, {
  foreignKey: 'buildingId',
  as: 'elevators',
  onDelete: 'RESTRICT',
});
Elevator.belongsTo(Building, {
  foreignKey: 'buildingId',
  as: 'building',
});

// Un ascensor tiene muchas órdenes
Elevator.hasMany(WorkOrder, {
  foreignKey: 'elevatorId',
  as: 'workOrders',
  onDelete: 'RESTRICT',
});
WorkOrder.belongsTo(Elevator, {
  foreignKey: 'elevatorId',
  as: 'elevator',
});

// Un técnico tiene muchas órdenes asignadas
User.hasMany(WorkOrder, {
  foreignKey: 'technicianId',
  as: 'assignedOrders',
  onDelete: 'RESTRICT',
});
WorkOrder.belongsTo(User, {
  foreignKey: 'technicianId',
  as: 'technician',
});

module.exports = { Building, Elevator, User, WorkOrder };
