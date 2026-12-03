const express = require('express');
const { getDashboard } = require('../controllers/dashboard.controller');
const { requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', requireAdmin, getDashboard);

module.exports = router;
