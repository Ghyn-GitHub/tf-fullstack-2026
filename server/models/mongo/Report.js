const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    workOrderId: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'workOrderId tiene que ser un número entero',
      },
    },
    registeredBy: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'registeredBy tiene que ser un número entero',
      },
    },
    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ChecklistTemplate',
      required: true,
    },
    templateSnapshot: {
      type: Object,
      required: true,
    },
    answers: {
      type: Object,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
  },
  {
    collection: 'reports',
    timestamps: { createdAt: 'submittedAt', updatedAt: false },
    minimize: false,
  },
);

module.exports = mongoose.model('Report', reportSchema);
