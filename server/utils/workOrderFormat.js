const { isOrderOverdue } = require('./dates');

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

const formatOrder = (order) => ({
  ...order.toJSON(),
  isOverdue: isOrderOverdue(order),
});

module.exports = { ORDER_INCLUDE, formatOrder };
