const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      match: /^[a-z][a-zA-Z0-9]*$/,
    },
    label: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['boolean', 'number', 'text', 'select'],
    },
    required: {
      type: Boolean,
      default: false,
    },
    options: {
      type: [String],
      default: undefined,
      required() {
        return this.type === 'select';
      },
      validate: {
        validator(options) {
          return this.type === 'select' && options.length >= 2;
        },
        message:
          'Solo los campos select llevan opciones, y necesitan al menos dos',
      },
    },
  },
  { _id: false },
);

const checklistTemplateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    workType: {
      type: String,
      required: true,
      enum: ['preventive', 'breakdown'],
    },
    elevatorType: {
      type: String,
      enum: ['electric', 'hydraulic'],
      required() {
        return this.workType === 'preventive';
      },
      validate: {
        validator() {
          return this.workType === 'preventive';
        },
        message: 'Las plantillas de avería no llevan tipo de ascensor',
      },
    },
    version: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
      validate: {
        validator: Number.isInteger,
        message: 'La versión tiene que ser un número entero',
      },
    },
    fields: {
      type: [fieldSchema],
      validate: {
        validator(fields) {
          const keys = fields.map((field) => field.key);
          return fields.length > 0 && new Set(keys).size === keys.length;
        },
        message: 'La plantilla necesita campos y sus key no se pueden repetir',
      },
    },
  },
  {
    collection: 'checklist_templates',
    timestamps: true,
  },
);

checklistTemplateSchema.index(
  { workType: 1, elevatorType: 1, version: 1 },
  { unique: true },
);

module.exports = mongoose.model('ChecklistTemplate', checklistTemplateSchema);
