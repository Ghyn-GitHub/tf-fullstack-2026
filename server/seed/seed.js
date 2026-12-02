require('dotenv').config();

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectMongoDB = require('../config/mongoDB');
const { sequelize, connectSqlDB } = require('../config/sqlDB');
const { Building, Elevator, User, WorkOrder } = require('../models/sql');
const { ChecklistTemplate, Report } = require('../models/mongo');
const data = require('./data');

const getAdminCredentials = () => {
  const { SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env;

  if (!SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
    throw new Error('Faltan SEED_ADMIN_EMAIL o SEED_ADMIN_PASSWORD');
  }

  if (SEED_ADMIN_PASSWORD.length < 12) {
    throw new Error('SEED_ADMIN_PASSWORD necesita al menos 12 caracteres');
  }

  return { email: SEED_ADMIN_EMAIL, password: SEED_ADMIN_PASSWORD };
};

const resetDatabases = async () => {
  await sequelize.sync({ force: true });
  await Report.deleteMany();
  await ChecklistTemplate.deleteMany();
  await Report.syncIndexes();
  await ChecklistTemplate.syncIndexes();
};

const createUsers = async ({ email, password }) => {
  const admin = await User.create({
    name: 'Administrador',
    email,
    role: 'admin',
    passwordHash: await bcrypt.hash(password, 10),
  });

  const technicians = await User.bulkCreate(
    data.technicians.map((technician) => ({
      ...technician,
      role: 'technician',
    })),
    { validate: true },
  );

  return { admin, technicians };
};

const createBuildingsAndElevators = async () => {
  const elevators = [];

  for (const { elevators: elevatorData, ...buildingData } of data.buildings) {
    const building = await Building.create(buildingData);
    const created = await Elevator.bulkCreate(
      elevatorData.map((elevator) => ({
        ...elevator,
        buildingId: building.id,
      })),
      { validate: true },
    );

    elevators.push(...created);
  }

  return elevators;
};

const createWorkOrdersAndReports = async ({
  admin,
  technicians,
  elevators,
  templates,
}) => {
  const elevatorsByCode = new Map(elevators.map((e) => [e.code, e]));
  const techniciansByEmail = new Map(technicians.map((t) => [t.email, t]));

  for (const {
    elevatorCode,
    technicianEmail,
    report,
    ...orderData
  } of data.workOrders) {
    const elevator = elevatorsByCode.get(elevatorCode);
    const technician = technicianEmail
      ? techniciansByEmail.get(technicianEmail)
      : null;

    if (!elevator || (technicianEmail && !technician)) {
      throw new Error(`Datos incorrectos en la orden de ${elevatorCode}`);
    }

    const isCompleted = orderData.status === 'completed';
    const order = await WorkOrder.create({
      ...orderData,
      elevatorId: elevator.id,
      technicianId: technician ? technician.id : null,
      completedAt: isCompleted
        ? new Date(`${orderData.scheduledDate}T12:00:00`)
        : null,
    });

    if (report) {
      const template = templates.find(
        (t) =>
          t.workType === order.type &&
          (order.type === 'breakdown' || t.elevatorType === elevator.type),
      );
      const { name, version, fields } = template.toObject();

      await Report.create({
        workOrderId: order.id,
        registeredBy: admin.id,
        templateId: template._id,
        templateSnapshot: { name, version, fields },
        answers: report.answers,
        notes: report.notes,
      });
    }
  }
};

const seed = async () => {
  try {
    const adminCredentials = getAdminCredentials();

    await connectMongoDB();
    await connectSqlDB();

    console.log('Borrando los datos y creando las tablas de nuevo...');
    await resetDatabases();

    const { admin, technicians } = await createUsers(adminCredentials);
    const elevators = await createBuildingsAndElevators();
    const templates = await ChecklistTemplate.insertMany(data.templates);
    await createWorkOrdersAndReports({
      admin,
      technicians,
      elevators,
      templates,
    });

    console.log('Datos iniciales cargados');
  } catch (error) {
    console.error('Error en el seed:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
    await mongoose.disconnect();
  }
};

seed();
