const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const yaml = require('js-yaml');
const healthRoutes = require('./routes/health.routes');
const authRoutes = require('./routes/auth.routes');
const buildingRoutes = require('./routes/buildings.routes');
const elevatorRoutes = require('./routes/elevators.routes');
const technicianRoutes = require('./routes/technicians.routes');
const workOrderRoutes = require('./routes/workOrders.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const { notFound, errorHandler } = require('./middlewares/error.middleware');

const openApiSpec = yaml.load(
  fs.readFileSync(path.join(__dirname, 'docs', 'openapi.yaml'), 'utf8'),
);

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/buildings', buildingRoutes);
app.use('/api/elevators', elevatorRoutes);
app.use('/api/technicians', technicianRoutes);
app.use('/api/work-orders', workOrderRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
