const express = require('express');
const {
  getWorkOrders,
  getWorkOrderById,
  createWorkOrder,
  updateWorkOrder,
  startWorkOrder,
  deleteWorkOrder,
} = require('../controllers/workOrders.controller');
const { requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requireAdmin);

router.get('/', getWorkOrders);
router.get('/:id', getWorkOrderById);
router.post('/', createWorkOrder);
router.put('/:id', updateWorkOrder);
router.patch('/:id/start', startWorkOrder);
router.delete('/:id', deleteWorkOrder);

module.exports = router;
