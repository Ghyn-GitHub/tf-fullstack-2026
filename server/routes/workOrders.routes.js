const express = require('express');
const {
  getWorkOrders,
  getWorkOrderById,
  createWorkOrder,
  updateWorkOrder,
  startWorkOrder,
  deleteWorkOrder,
} = require('../controllers/workOrders.controller');
const {
  getOrderTemplate,
  registerReport,
  getReport,
} = require('../controllers/reports.controller');
const { requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requireAdmin);

router.get('/', getWorkOrders);
router.get('/:id', getWorkOrderById);
router.post('/', createWorkOrder);
router.put('/:id', updateWorkOrder);
router.patch('/:id/start', startWorkOrder);
router.delete('/:id', deleteWorkOrder);
router.get('/:id/template', getOrderTemplate);
router.post('/:id/report', registerReport);
router.get('/:id/report', getReport);

module.exports = router;
