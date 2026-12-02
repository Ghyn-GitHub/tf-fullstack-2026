const { Op } = require('sequelize');
const { User, WorkOrder } = require('../models/sql');
const HttpError = require('../utils/HttpError');
const parseId = require('../utils/parseId');
const pickFields = require('../utils/pickFields');
const { getPagination, formatPage } = require('../utils/pagination');

const TECHNICIAN_FIELDS = ['name', 'email', 'isActive'];
const SORT_FIELDS = ['name', 'email', 'createdAt'];
const OPEN_STATUSES = ['pending', 'in_progress'];

// Devuelve solo los datos públicos del técnico
const formatTechnician = ({
  id,
  name,
  email,
  isActive,
  createdAt,
  updatedAt,
}) => ({
  id,
  name,
  email,
  isActive,
  createdAt,
  updatedAt,
});

const getTechnicianData = (body) => {
  const data = pickFields(body, TECHNICIAN_FIELDS);

  if (data.isActive !== undefined && typeof data.isActive !== 'boolean') {
    throw new HttpError(400, 'isActive tiene que ser true o false');
  }

  return data;
};

const findTechnicianOr404 = async (id) => {
  const technician = await User.findOne({
    where: { id: parseId(id), role: 'technician' },
  });

  if (!technician) {
    throw new HttpError(404, 'Técnico no encontrado');
  }

  return technician;
};

const getTechnicians = async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { search, active, sort, order } = req.query;
  const where = { role: 'technician' };

  if (typeof search === 'string' && search.trim()) {
    const term = `%${search.trim()}%`;
    where[Op.or] = [
      { name: { [Op.iLike]: term } },
      { email: { [Op.iLike]: term } },
    ];
  }

  if (active === 'true' || active === 'false') {
    where.isActive = active === 'true';
  }

  const sortField = SORT_FIELDS.includes(sort) ? sort : 'name';
  const direction = order === 'desc' ? 'DESC' : 'ASC';

  const result = await User.findAndCountAll({
    where,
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
        { count: result.count, rows: result.rows.map(formatTechnician) },
        { page, limit },
      ),
    );
};

const getTechnicianById = async (req, res) => {
  const technician = await findTechnicianOr404(req.params.id);
  res.status(200).json(formatTechnician(technician));
};

const createTechnician = async (req, res) => {
  const technician = await User.create({
    ...getTechnicianData(req.body),
    role: 'technician',
    passwordHash: null,
  });

  res.status(201).json(formatTechnician(technician));
};

const updateTechnician = async (req, res) => {
  const technician = await findTechnicianOr404(req.params.id);
  const data = getTechnicianData(req.body);

  if (data.isActive === false && technician.isActive) {
    const openOrders = await WorkOrder.count({
      where: {
        technicianId: technician.id,
        status: { [Op.in]: OPEN_STATUSES },
      },
    });

    if (openOrders > 0) {
      throw new HttpError(
        409,
        'No se puede desactivar un técnico con órdenes pendientes o en curso',
      );
    }
  }

  technician.set(data);
  await technician.save();

  res.status(200).json(formatTechnician(technician));
};

const deleteTechnician = async (req, res) => {
  const technician = await findTechnicianOr404(req.params.id);
  const orderCount = await WorkOrder.count({
    where: { technicianId: technician.id },
  });

  if (orderCount > 0) {
    throw new HttpError(
      409,
      'No se puede eliminar un técnico con órdenes. Desactívalo en su lugar',
    );
  }

  await technician.destroy();
  res.status(204).end();
};

module.exports = {
  getTechnicians,
  getTechnicianById,
  createTechnician,
  updateTechnician,
  deleteTechnician,
};
