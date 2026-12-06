import { useState } from 'react';
import FormField from '../ui/FormField';
import SelectField from '../ui/SelectField';
import { ORDER_TYPE_LABELS, toOptions } from '../../utils/labels';

const TYPE_OPTIONS = toOptions(ORDER_TYPE_LABELS);

const validate = (values, isPending) => {
  const errors = {};

  if (!isPending && !values.technicianId) {
    errors.technicianId = 'Una orden iniciada necesita un técnico';
  }

  if (!ORDER_TYPE_LABELS[values.type]) {
    errors.type = 'Selecciona el tipo de orden';
  }

  if (!values.scheduledDate) {
    errors.scheduledDate = 'Selecciona la fecha programada';
  }

  if (!values.description.trim()) {
    errors.description = 'Describe el trabajo a realizar';
  }

  return errors;
};

const getTechnicianOptions = (technicians, currentTechnician) => {
  const options = technicians.map((technician) => ({
    value: String(technician.id),
    label: technician.name,
  }));

  const isCurrentListed = technicians.some(
    (technician) => technician.id === currentTechnician?.id,
  );

  if (currentTechnician && !isCurrentListed) {
    options.push({
      value: String(currentTechnician.id),
      label: `${currentTechnician.name} (inactivo)`,
    });
  }

  return options;
};

function OrderForm({
  initialValues,
  technicians,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const isPending = (initialValues?.status ?? 'pending') === 'pending';
  const technicianOptions = getTechnicianOptions(
    technicians,
    initialValues?.technician,
  );

  const [values, setValues] = useState({
    technicianId: initialValues?.technicianId
      ? String(initialValues.technicianId)
      : '',
    type: initialValues?.type ?? '',
    scheduledDate: initialValues?.scheduledDate ?? '',
    description: initialValues?.description ?? '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = validate(values, isPending);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    try {
      await onSubmit({
        technicianId: values.technicianId ? Number(values.technicianId) : null,
        type: values.type,
        scheduledDate: values.scheduledDate,
        description: values.description.trim(),
      });
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex max-w-xl flex-col gap-4 rounded-lg bg-white p-6 shadow"
    >
      <SelectField
        id="technicianId"
        name="technicianId"
        label="Técnico"
        placeholder={isPending ? 'Sin asignar' : undefined}
        options={technicianOptions}
        value={values.technicianId}
        onChange={handleChange}
        error={errors.technicianId}
      />

      <div className="flex flex-col gap-1">
        <SelectField
          id="type"
          name="type"
          label="Tipo"
          placeholder="Selecciona un tipo"
          options={TYPE_OPTIONS}
          value={values.type}
          onChange={handleChange}
          error={errors.type}
          disabled={!isPending}
        />
        {!isPending && (
          <p className="text-sm text-slate-500">
            El tipo solo se puede cambiar en órdenes pendientes.
          </p>
        )}
      </div>

      <FormField
        id="scheduledDate"
        name="scheduledDate"
        label="Fecha programada"
        type="date"
        value={values.scheduledDate}
        onChange={handleChange}
        error={errors.scheduledDate}
      />

      <div className="flex flex-col gap-1">
        <label htmlFor="description" className="text-sm font-medium">
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? 'description-error' : undefined
          }
          className={`rounded-lg border bg-white px-3 py-2 ${
            errors.description ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        {errors.description && (
          <p id="description-error" className="text-sm text-red-600">
            {errors.description}
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-red-600">
          {submitError}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-50"
        >
          {isSubmitting ? 'Guardando...' : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium hover:bg-slate-300"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
