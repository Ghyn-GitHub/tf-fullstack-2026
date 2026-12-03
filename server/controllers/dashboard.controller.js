const { Op } = require('sequelize');
const { WorkOrder } = require('../models/sql');
const { getToday } = require('../utils/dates');
const { ORDER_INCLUDE, formatOrder } = require('../utils/workOrderFormat');

const OPEN_STATUSES = ['pending', 'in_progress'];
const ATTENTION_LIMIT = 10;

const getDashboard = async (req, res) => {
  const today = getToday();
  const monthStart = `${today.slice(0, 7)}-01`;
  const isOpen = { status: { [Op.in]: OPEN_STATUSES } };
  const isOverdue = { ...isOpen, scheduledDate: { [Op.lt]: today } };

  const [pending, inProgress, overdue, completedThisMonth, attentionOrders] =
    await Promise.all([
      WorkOrder.count({ where: { status: 'pending' } }),
      WorkOrder.count({ where: { status: 'in_progress' } }),
      WorkOrder.count({ where: isOverdue }),
      WorkOrder.count({
        where: {
          status: 'completed',
          completedAt: { [Op.gte]: monthStart },
        },
      }),
      WorkOrder.findAll({
        where: {
          ...isOpen,
          [Op.or]: [
            { type: 'breakdown' },
            { scheduledDate: { [Op.lt]: today } },
          ],
        },
        include: ORDER_INCLUDE,
        order: [
          ['scheduledDate', 'ASC'],
          ['id', 'ASC'],
        ],
        limit: ATTENTION_LIMIT,
      }),
    ]);

  res.status(200).json({
    summary: { pending, inProgress, overdue, completedThisMonth },
    attention: attentionOrders.map(formatOrder),
  });
};

module.exports = { getDashboard };
