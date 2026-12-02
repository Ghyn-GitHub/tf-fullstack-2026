const { Op } = require('sequelize');
const { Building, Elevator } = require('../models/sql');
const HttpError = require('../utils/HttpError');
const parseId = require('../utils/parseId');
const { getPagination, formatPage } = require('../utils/pagination');

const BUILDING_FIELDS = [
  'name',
  'address',
  'postalCode',
  'contactName',
  'contactPhone',
];
const SORT_FIELDS = ['name', 'postalCode', 'createdAt'];

// Copia solo los campos permitidos y quita los espacios de los extremos
const pickBuildingData = (body = {}) =>
  Object.fromEntries(
    BUILDING_FIELDS.filter((field) => body[field] !== undefined).map(
      (field) => [
        field,
        typeof body[field] === 'string' ? body[field].trim() : body[field],
      ],
    ),
  );

const findBuildingOr404 = async (id, options = {}) => {
  const building = await Building.findByPk(parseId(id), options);

  if (!building) {
    throw new HttpError(404, 'Edificio no encontrado');
  }

  return building;
};

const getBuildings = async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { search, sort, order } = req.query;
  const where = {};

  if (typeof search === 'string' && search.trim()) {
    const term = `%${search.trim()}%`;
    where[Op.or] = [
      { name: { [Op.iLike]: term } },
      { address: { [Op.iLike]: term } },
    ];
  }

  const sortField = SORT_FIELDS.includes(sort) ? sort : 'name';
  const direction = order === 'desc' ? 'DESC' : 'ASC';

  const result = await Building.findAndCountAll({
    where,
    limit,
    offset,
    order: [
      [sortField, direction],
      ['id', 'ASC'],
    ],
  });

  res.status(200).json(formatPage(result, { page, limit }));
};

const getBuildingById = async (req, res) => {
  const building = await findBuildingOr404(req.params.id, {
    include: 'elevators',
    order: [['elevators', 'code', 'ASC']],
  });

  res.status(200).json(building);
};

const createBuilding = async (req, res) => {
  const building = await Building.create(pickBuildingData(req.body));
  res.status(201).json(building);
};

const updateBuilding = async (req, res) => {
  const building = await findBuildingOr404(req.params.id);

  building.set(pickBuildingData(req.body));
  await building.save();

  res.status(200).json(building);
};

const deleteBuilding = async (req, res) => {
  const building = await findBuildingOr404(req.params.id);
  const elevatorCount = await Elevator.count({
    where: { buildingId: building.id },
  });

  if (elevatorCount > 0) {
    throw new HttpError(409, 'No se puede eliminar un edificio con ascensores');
  }

  await building.destroy();
  res.status(204).end();
};

module.exports = {
  getBuildings,
  getBuildingById,
  createBuilding,
  updateBuilding,
  deleteBuilding,
};
