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
  { name: 'Pablo Navarro', email: 'pablo.navarro@example.com', isActive: true },
  { name: 'Sofía Herrera', email: 'sofia.herrera@example.com', isActive: true },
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
  {
    name: 'Torre Diagonal',
    address: 'Av. Diagonal 520, Barcelona',
    postalCode: '08006',
    contactName: 'Núria Puig',
    contactPhone: '633000004',
    elevators: [
      {
        code: 'ASC-0006',
        type: 'electric',
        manufacturer: 'Elevia',
        model: 'E-500',
      },
      {
        code: 'ASC-0007',
        type: 'electric',
        manufacturer: 'Elevia',
        model: 'E-500',
      },
      {
        code: 'ASC-0008',
        type: 'hydraulic',
        manufacturer: 'Ascendia',
        model: 'H-120',
      },
    ],
  },
  {
    name: 'Residencial Los Olivos',
    address: 'C/ Olivar 8, Sevilla',
    postalCode: '41003',
    contactName: 'Antonio Romero',
    contactPhone: '644000005',
    elevators: [
      {
        code: 'ASC-0009',
        type: 'hydraulic',
        manufacturer: 'TecnoLift',
        model: 'TH-2',
      },
    ],
  },
  {
    name: 'Edificio Puerta del Sol',
    address: 'C/ Mayor 1, Madrid',
    postalCode: '28013',
    contactName: 'Lucía Fernández',
    contactPhone: '912000006',
    elevators: [],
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
  // Historial: órdenes completadas con su parte
  {
    elevatorCode: 'ASC-0002',
    technicianEmail: 'marta.sanz@example.com',
    type: 'preventive',
    status: 'completed',
    scheduledDate: daysFromToday(-40),
    description: 'Revisión mensual',
    report: {
      answers: {
        oilLevel: 'Bajo',
        leaks: false,
        valves: true,
        oilTemperature: 38,
      },
      notes: 'Se rellena el depósito de aceite.',
    },
  },
  {
    elevatorCode: 'ASC-0004',
    technicianEmail: 'pablo.navarro@example.com',
    type: 'breakdown',
    status: 'completed',
    scheduledDate: daysFromToday(-15),
    description: 'Ruido fuerte al arrancar',
    report: {
      answers: {
        cause: 'Junta del pistón desgastada',
        solution: 'Sustitución de la junta y purga del circuito',
        partsReplaced: 'Junta del pistón',
        operational: true,
      },
      notes: 'Revisar de nuevo en la próxima visita preventiva.',
    },
  },
  {
    elevatorCode: 'ASC-0006',
    technicianEmail: 'sofia.herrera@example.com',
    type: 'preventive',
    status: 'completed',
    scheduledDate: daysFromToday(-10),
    description: 'Revisión mensual',
    report: {
      answers: {
        brakes: 'Ajustado',
        doors: true,
        emergencyLight: false,
        motorTemperature: 52,
      },
      notes: 'Luz de emergencia fundida, pendiente de recambio.',
    },
  },
  {
    elevatorCode: 'ASC-0007',
    technicianEmail: 'sofia.herrera@example.com',
    type: 'breakdown',
    status: 'completed',
    scheduledDate: daysFromToday(-8),
    description: 'El botón de la planta 5 no responde',
    report: {
      answers: {
        cause: 'Pulsador dañado',
        solution: 'Cambio del pulsador de la botonera',
        partsReplaced: 'Pulsador planta 5',
        operational: true,
      },
      notes: '',
    },
  },
  {
    elevatorCode: 'ASC-0009',
    technicianEmail: 'laura.gomez@example.com',
    type: 'breakdown',
    status: 'completed',
    scheduledDate: daysFromToday(-4),
    description: 'Fuga de aceite en el foso',
    report: {
      answers: {
        cause: 'Latiguillo roto',
        solution: 'Sustitución del latiguillo; ascensor parado hasta recibir válvula',
        partsReplaced: 'Latiguillo hidráulico',
        operational: false,
      },
      notes: 'Pedida válvula nueva al fabricante.',
    },
  },
  // Órdenes en curso y pendientes
  {
    elevatorCode: 'ASC-0006',
    technicianEmail: 'pablo.navarro@example.com',
    type: 'breakdown',
    status: 'in_progress',
    scheduledDate: daysFromToday(0),
    description: 'Cambio de la luz de emergencia',
  },
  {
    elevatorCode: 'ASC-0008',
    technicianEmail: 'ivan.ruiz@example.com',
    type: 'preventive',
    status: 'pending',
    scheduledDate: daysFromToday(1),
    description: 'Revisión mensual',
  },
  {
    elevatorCode: 'ASC-0009',
    technicianEmail: 'laura.gomez@example.com',
    type: 'breakdown',
    status: 'pending',
    scheduledDate: daysFromToday(3),
    description: 'Montaje de la válvula nueva',
  },
  {
    elevatorCode: 'ASC-0007',
    technicianEmail: null,
    type: 'preventive',
    status: 'pending',
    scheduledDate: daysFromToday(7),
    description: 'Revisión mensual',
  },
  {
    elevatorCode: 'ASC-0001',
    technicianEmail: 'sofia.herrera@example.com',
    type: 'breakdown',
    status: 'pending',
    scheduledDate: daysFromToday(-2),
    description: 'La cabina no nivela bien en la planta baja',
  },
  {
    elevatorCode: 'ASC-0005',
    technicianEmail: null,
    type: 'preventive',
    status: 'pending',
    scheduledDate: daysFromToday(14),
    description: 'Revisión trimestral',
  },
];

module.exports = { technicians, buildings, templates, workOrders };
