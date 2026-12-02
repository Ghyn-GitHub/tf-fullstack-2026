// Devuelve una fecha relativa a hoy en formato YYYY-MM-DD
const daysFromToday = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const technicians = [
  { name: 'Laura Gómez', email: 'laura.gomez@example.com', isActive: true },
  { name: 'Iván Ruiz', email: 'ivan.ruiz@example.com', isActive: true },
  { name: 'Marta Sanz', email: 'marta.sanz@example.com', isActive: false },
];

const buildings = [
  {
    name: 'Residencial Las Acacias',
    address: 'C/ de las Acacias 12, Madrid',
    postalCode: '28010',
    contactName: 'Carmen López',
    contactPhone: '600000001',
    elevators: [
      {
        code: 'ASC-0001',
        type: 'electric',
        manufacturer: 'Elevia',
        model: 'E-200',
      },
    ],
  },
  {
    name: 'Edificio Mirador',
    address: 'Av. del Puerto 45, Valencia',
    postalCode: '46023',
    contactName: 'Jorge Martín',
    contactPhone: '611000002',
    elevators: [
      {
        code: 'ASC-0002',
        type: 'hydraulic',
        manufacturer: 'Ascendia',
        model: 'H-90',
      },
      {
        code: 'ASC-0003',
        type: 'electric',
        manufacturer: 'Elevia',
        model: 'E-300',
      },
    ],
  },
  {
    name: 'Comunidad Plaza Mayor',
    address: 'Pl. Mayor 3, Salamanca',
    postalCode: '37002',
    contactName: 'Elena Ruiz',
    contactPhone: '622000003',
    elevators: [
      {
        code: 'ASC-0004',
        type: 'hydraulic',
        manufacturer: 'TecnoLift',
        model: 'TH-1',
      },
      {
        code: 'ASC-0005',
        type: 'electric',
        manufacturer: 'TecnoLift',
        model: 'TE-2',
      },
    ],
  },
];

const templates = [
  {
    name: 'Preventivo eléctrico',
    workType: 'preventive',
    elevatorType: 'electric',
    fields: [
      {
        key: 'brakes',
        label: 'Estado del freno',
        type: 'select',
        required: true,
        options: ['Correcto', 'Ajustado', 'Requiere sustitución'],
      },
      {
        key: 'doors',
        label: '¿Las puertas funcionan bien?',
        type: 'boolean',
        required: true,
      },
      {
        key: 'emergencyLight',
        label: '¿Funciona la luz de emergencia?',
        type: 'boolean',
        required: true,
      },
      {
        key: 'motorTemperature',
        label: 'Temperatura del motor (°C)',
        type: 'number',
      },
    ],
  },
  {
    name: 'Preventivo hidráulico',
    workType: 'preventive',
    elevatorType: 'hydraulic',
    fields: [
      {
        key: 'oilLevel',
        label: 'Nivel de aceite',
        type: 'select',
        required: true,
        options: ['Correcto', 'Bajo'],
      },
      { key: 'leaks', label: '¿Hay fugas?', type: 'boolean', required: true },
      {
        key: 'valves',
        label: '¿Las válvulas funcionan bien?',
        type: 'boolean',
        required: true,
      },
      {
        key: 'oilTemperature',
        label: 'Temperatura del aceite (°C)',
        type: 'number',
      },
    ],
  },
  {
    name: 'Avería',
    workType: 'breakdown',
    fields: [
      {
        key: 'cause',
        label: 'Causa de la avería',
        type: 'text',
        required: true,
      },
      {
        key: 'solution',
        label: 'Solución aplicada',
        type: 'text',
        required: true,
      },
      { key: 'partsReplaced', label: 'Piezas sustituidas', type: 'text' },
      {
        key: 'operational',
        label: '¿El ascensor queda en funcionamiento?',
        type: 'boolean',
        required: true,
      },
    ],
  },
];

const workOrders = [
  {
    elevatorCode: 'ASC-0001',
    technicianEmail: 'laura.gomez@example.com',
    type: 'preventive',
    status: 'completed',
    scheduledDate: daysFromToday(-6),
    description: 'Revisión mensual',
    report: {
      answers: {
        brakes: 'Correcto',
        doors: true,
        emergencyLight: true,
        motorTemperature: 45,
      },
      notes: 'Sin incidencias.',
    },
  },
  {
    elevatorCode: 'ASC-0002',
    technicianEmail: 'ivan.ruiz@example.com',
    type: 'breakdown',
    status: 'in_progress',
    scheduledDate: daysFromToday(-1),
    description: 'La cabina se detiene entre plantas',
  },
  {
    elevatorCode: 'ASC-0003',
    technicianEmail: 'laura.gomez@example.com',
    type: 'preventive',
    status: 'pending',
    scheduledDate: daysFromToday(-3),
    description: 'Revisión mensual',
  },
  {
    elevatorCode: 'ASC-0004',
    technicianEmail: null,
    type: 'preventive',
    status: 'pending',
    scheduledDate: daysFromToday(2),
    description: 'Revisión mensual',
  },
  {
    elevatorCode: 'ASC-0005',
    technicianEmail: 'ivan.ruiz@example.com',
    type: 'breakdown',
    status: 'pending',
    scheduledDate: daysFromToday(0),
    description: 'La puerta no cierra en la planta 2',
  },
];

module.exports = { technicians, buildings, templates, workOrders };
