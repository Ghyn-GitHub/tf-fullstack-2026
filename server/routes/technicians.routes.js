const express = require('express');
const {
  getTechnicians,
  getTechnicianById,
  createTechnician,
  updateTechnician,
  deleteTechnician,
} = require('../controllers/technicians.controller');
const { requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requireAdmin);

router.get('/', getTechnicians);
router.get('/:id', getTechnicianById);
router.post('/', createTechnician);
router.put('/:id', updateTechnician);
router.delete('/:id', deleteTechnician);

module.exports = router;
