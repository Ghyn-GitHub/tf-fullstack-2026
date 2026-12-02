const { Op } = require('sequelize');
const { Elevator, User, WorkOrder } = require('../models/sql');
const HttpError = require('../utils/HttpError');
const parseId = require('../utils/parseId');
const { getPagination, formatPage } = require('../utils/pagination');
const { getToday } = require('../utils/dates');
const pickFields = require('../utils/pickFields');

const ORDER_TYPES = ['preventive', 'breakdown'];
const ORDER_STATUSES = ['pending', 'in_progress', 'completed'];
const OPEN_STATUSES = ['pending', 'in_progress'];
const SORT_FIELDS = ['scheduledDate', 'createdAt', 'status'];
const ORDER_FIELDS = [
  'elevatorId',
  'technicianId',
  'type',
  'scheduledDate',
  'description',
];

const ORDER_INCLUDE = [
  {
    association: 'elevator',
    attributes: ['id', 'code', 'type'],
    include: [
      { association: 'building', attributes: ['id', 'name', 'address'] },
    ],
  },
  { association: 'technician', attributes: ['id', 'name', 'isActive'] },
];

// Añade isOverdue: la fecha ya ha pasado y la orden no está completada
const formatOrder = (order) => ({
  ...order.toJSON(),
  isOverdue: order.status !== 'completed' && order.scheduledDate < getToday(),
});

const findOrderOr404 = async (id, options = {}) => {
  const order = await WorkOrder.findByPk(parseId(id), options);

  if (!order) {
    throw new HttpError(404, 'Orden no encontrada');
  }

  return order;
};

const findActiveTechnician = (id) =>
  User.findOne({ where: { id, role: 'technician', isActive: true } });

const getOrderData = async (body) => {
  const data = pickFields(body, ORDER_FIELDS);

  if (data.elevatorId !== undefined) {
    data.elevatorId = parseId(data.elevatorId);

    if (!(await Elevator.findByPk(data.elevatorId))) {
      throw new HttpError(400, 'El ascensor indicado no existe');
    }
  }

  if (data.technicianId !== undefined && data.technicianId !== null) {
    data.technicianId = parseId(data.technicianId);

    if (!(await findActiveTechnician(data.technicianId))) {
      throw new HttpError(
        400,
        'El técnico indicado no existe o no está activo',
      );
    }
  }

  return data;
};

const getWorkOrders = async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { status, type, technicianId, elevatorId, overdue, sort, order } =
    req.query;
  const where = {};

  if (ORDER_STATUSES.includes(status)) {
    where.status = status;
  }

  if (ORDER_TYPES.includes(type)) {
    where.type = type;
  }

  if (technicianId !== undefined) {
    where.technicianId = parseId(technicianId);
  }

  if (elevatorId !== undefined) {
    where.elevatorId = parseId(elevatorId);
  }

  if (overdue === 'true') {
    where.scheduledDate = { [Op.lt]: getToday() };
    where.status = {
      [Op.in]: OPEN_STATUSES.filter(
        (openStatus) => !where.status || openStatus === where.status,
      ),
    };
  }

  const sortField = SORT_FIELDS.includes(sort) ? sort : 'scheduledDate';
  const direction = order === 'desc' ? 'DESC' : 'ASC';

  const result = await WorkOrder.findAndCountAll({
    where,
    include: ORDER_INCLUDE,
    distinct: true,
    limit,
    offset,
    order: [
      [sortField, direction],
      ['id', 'ASC'],
    ],
  });

  res
    .status(200)
    .json(
      formatPage(
        { count: result.count, rows: result.rows.map(formatOrder) },
        { page, limit },
      ),
    );
};

const getWorkOrderById = async (req, res) => {
  const order = await findOrderOr404(req.params.id, {
    include: ORDER_INCLUDE,
  });

  res.status(200).json(formatOrder(order));
};

const createWorkOrder = async (req, res) => {
  const data = await getOrderData(req.body);
  const order = await WorkOrder.create({
    ...data,
    status: 'pending',
    completedAt: null,
  });

  await order.reload({ include: ORDER_INCLUDE });
  res.status(201).json(formatOrder(order));
};

const updateWorkOrder = async (req, res) => {
  const order = await findOrderOr404(req.params.id);

  if (order.status === 'completed') {
    throw new HttpError(409, 'No se puede modificar una orden completada');
  }

  const data = await getOrderData(req.body);
  const changesElevator =
    data.elevatorId !== undefined && data.elevatorId !== order.elevatorId;
  const changesType = data.type !== undefined && data.type !== order.type;

  if (order.status !== 'pending' && (changesElevator || changesType)) {
    throw new HttpError(
      409,
      'El ascensor y el tipo solo se pueden cambiar en órdenes pendientes',
    );
  }

  order.set(data);
  await order.save();
  await order.reload({ include: ORDER_INCLUDE });

  res.status(200).json(formatOrder(order));
};

const startWorkOrder = async (req, res) => {
  const order = await findOrderOr404(req.params.id);

  if (order.status !== 'pending') {
    throw new HttpError(409, 'Solo se pueden iniciar órdenes pendientes');
  }

  if (!order.technicianId) {
    throw new HttpError(409, 'Asigna un técnico antes de iniciar la orden');
  }

  if (!(await findActiveTechnician(order.technicianId))) {
    throw new HttpError(409, 'El técnico asignado no está activo');
  }

  order.status = 'in_progress';
  await order.save();
  await order.reload({ include: ORDER_INCLUDE });

  res.status(200).json(formatOrder(order));
};

const deleteWorkOrder = async (req, res) => {
  const order = await findOrderOr404(req.params.id);

  if (order.status !== 'pending') {
    throw new HttpError(409, 'Solo se pueden eliminar órdenes pendientes');
  }

  await order.destroy();
  res.status(204).end();
};

module.exports = {
  getWorkOrders,
  getWorkOrderById,
  createWorkOrder,
  updateWorkOrder,
  startWorkOrder,
  deleteWorkOrder,
};
