const express = require('express');
const {
  getElevators,
  getElevatorById,
  createElevator,
  updateElevator,
  deleteElevator,
  getElevatorHistory,
} = require('../controllers/elevators.controller');
const { requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requireAdmin);

router.get('/', getElevators);
router.get('/:id', getElevatorById);
router.post('/', createElevator);
router.put('/:id', updateElevator);
router.delete('/:id', deleteElevator);
router.get('/:id/history', getElevatorHistory);

module.exports = router;
