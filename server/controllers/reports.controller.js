const { WorkOrder } = require('../models/sql');
const { ChecklistTemplate, Report } = require('../models/mongo');
const HttpError = require('../utils/HttpError');
const parseId = require('../utils/parseId');
const validateAnswers = require('../utils/validateAnswers');

const findOrderWithElevator = async (id) => {
  const order = await WorkOrder.findByPk(parseId(id), {
    include: { association: 'elevator', attributes: ['id', 'type'] },
  });

  if (!order) {
    throw new HttpError(404, 'Orden no encontrada');
  }

  return order;
};

// Busca la versión más reciente de la plantilla que corresponde a la orden
const findTemplateForOrder = async (order) => {
  const filter = { workType: order.type };

  if (order.type === 'preventive') {
    filter.elevatorType = order.elevator.type;
  }

  const template = await ChecklistTemplate.findOne(filter).sort({
    version: -1,
  });

  if (!template) {
    throw new HttpError(
      409,
      'No hay ninguna plantilla para este tipo de orden',
    );
  }

  return template;
};

const getOrderTemplate = async (req, res) => {
  const order = await findOrderWithElevator(req.params.id);
  const template = await findTemplateForOrder(order);

  res.status(200).json(template);
};

const registerReport = async (req, res) => {
  const order = await findOrderWithElevator(req.params.id);

  if (order.status !== 'in_progress') {
    throw new HttpError(
      409,
      'Solo se puede registrar el parte de una orden en curso',
    );
  }

  // Si un intento anterior guardó el parte pero no completó la orden,
  // reutilizamos ese parte sin modificarlo
  let report = await Report.findOne({ workOrderId: order.id });
  let status = 200;

  if (!report) {
    const template = await findTemplateForOrder(order);
    const { answers, notes } = req.body ?? {};
    const { errors, cleanAnswers } = validateAnswers(template.fields, answers);

    if (errors.length > 0) {
      throw new HttpError(400, 'Respuestas no válidas', errors);
    }

    const { name, version, fields } = template.toObject();

    report = await Report.create({
      workOrderId: order.id,
      registeredBy: req.user.id,
      templateId: template._id,
      templateSnapshot: { name, version, fields },
      answers: cleanAnswers,
      notes: typeof notes === 'string' ? notes : undefined,
    });
    status = 201;
  }

  order.status = 'completed';
  order.completedAt = new Date();
  await order.save();

  res
    .status(status)
    .json({ workOrderId: order.id, status: order.status, report });
};

const getReport = async (req, res) => {
  const report = await Report.findOne({ workOrderId: parseId(req.params.id) });

  if (!report) {
    throw new HttpError(404, 'Esta orden no tiene parte');
  }

  res.status(200).json(report);
};

module.exports = { getOrderTemplate, registerReport, getReport };
