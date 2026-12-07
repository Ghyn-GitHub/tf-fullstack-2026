const { Op } = require('sequelize');
const { Building, Elevator, WorkOrder } = require('../models/sql');
const HttpError = require('../utils/HttpError');
const parseId = require('../utils/parseId');
const pickFields = require('../utils/pickFields');
const { getPagination, formatPage } = require('../utils/pagination');
const { Report } = require('../models/mongo');
const { isOrderOverdue } = require('../utils/dates');

const ELEVATOR_FIELDS = ['buildingId', 'code', 'type', 'manufacturer', 'model'];
const ELEVATOR_TYPES = ['electric', 'hydraulic'];
const SORT_FIELDS = ['code', 'type', 'createdAt'];
const BUILDING_SUMMARY = {
  association: 'building',
  attributes: ['id', 'name', 'address'],
};

const getElevatorData = async (body) => {
  const data = pickFields(body, ELEVATOR_FIELDS);

  if (typeof data.code === 'string') {
    data.code = data.code.toUpperCase();
  }

  if (data.buildingId !== undefined) {
    data.buildingId = parseId(data.buildingId);
    const building = await Building.findByPk(data.buildingId);

    if (!building) {
      throw new HttpError(400, 'El edificio indicado no existe');
    }
  }

  return data;
};

const findElevatorOr404 = async (id, options = {}) => {
  const elevator = await Elevator.findByPk(parseId(id), options);

  if (!elevator) {
    throw new HttpError(404, 'Ascensor no encontrado');
  }

  return elevator;
};

const getElevators = async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { search, type, buildingId, sort, order } = req.query;
  const where = {};

  if (typeof search === 'string' && search.trim()) {
    where.code = { [Op.iLike]: `%${search.trim()}%` };
  }

  if (ELEVATOR_TYPES.includes(type)) {
    where.type = type;
  }

  if (buildingId !== undefined) {
    where.buildingId = parseId(buildingId);
  }

  const sortField = SORT_FIELDS.includes(sort) ? sort : 'code';
  const direction = order === 'desc' ? 'DESC' : 'ASC';

  const result = await Elevator.findAndCountAll({
    where,
    include: BUILDING_SUMMARY,
    limit,
    offset,
    order: [
      [sortField, direction],
      ['id', 'ASC'],
    ],
  });

  res.status(200).json(formatPage(result, { page, limit }));
};

const getElevatorById = async (req, res) => {
  const elevator = await findElevatorOr404(req.params.id, {
    include: BUILDING_SUMMARY,
  });

  res.status(200).json(elevator);
};

const createElevator = async (req, res) => {
  const elevator = await Elevator.create(await getElevatorData(req.body));
  res.status(201).json(elevator);
};

const updateElevator = async (req, res) => {
  const elevator = await findElevatorOr404(req.params.id);

  elevator.set(await getElevatorData(req.body));
  await elevator.save();

  res.status(200).json(elevator);
};

const deleteElevator = async (req, res) => {
  const elevator = await findElevatorOr404(req.params.id);
  const orderCount = await WorkOrder.count({
    where: { elevatorId: elevator.id },
  });

  if (orderCount > 0) {
    throw new HttpError(409, 'No se puede eliminar un ascensor con órdenes');
  }

  await elevator.destroy();
  res.status(204).end();
};

const getElevatorHistory = async (req, res) => {
  const elevator = await findElevatorOr404(req.params.id, {
    include: BUILDING_SUMMARY,
  });
  const { page, limit, offset } = getPagination(req.query);

  const result = await WorkOrder.findAndCountAll({
    where: { elevatorId: elevator.id },
    include: { association: 'technician', attributes: ['id', 'name'] },
    limit,
    offset,
    order: [
      ['scheduledDate', 'DESC'],
      ['id', 'DESC'],
    ],
  });

  // Una sola consulta a MongoDB para los partes de todas las órdenes de la página
  const orderIds = result.rows.map((order) => order.id);
  const reports = await Report.find(
    { workOrderId: { $in: orderIds } },
    { workOrderId: 1, submittedAt: 1, 'templateSnapshot.name': 1 },
  ).lean();
  const reportsByOrder = new Map(
    reports.map((report) => [report.workOrderId, report]),
  );

  const orders = result.rows.map((order) => {
    const report = reportsByOrder.get(order.id);

    return {
      ...order.toJSON(),
      isOverdue: isOrderOverdue(order),
      report: report
        ? {
            id: report._id,
            submittedAt: report.submittedAt,
            templateName: report.templateSnapshot.name,
          }
        : null,
    };
  });

  res.status(200).json({
    elevator,
    ...formatPage({ count: result.count, rows: orders }, { page, limit }),
  });
};

module.exports = {
  getElevators,
  getElevatorById,
  createElevator,
  updateElevator,
  deleteElevator,
  getElevatorHistory,
};
