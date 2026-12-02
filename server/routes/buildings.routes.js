const express = require('express');
const {
  getBuildings,
  getBuildingById,
  createBuilding,
  updateBuilding,
  deleteBuilding,
} = require('../controllers/buildings.controller');
const { requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requireAdmin);

router.get('/', getBuildings);
router.get('/:id', getBuildingById);
router.post('/', createBuilding);
router.put('/:id', updateBuilding);
router.delete('/:id', deleteBuilding);

module.exports = router;
