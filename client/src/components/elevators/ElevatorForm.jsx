import { useState } from 'react';
import FormField from '../ui/FormField';
import SelectField from '../ui/SelectField';
import { isValidElevatorCode } from '../../utils/validators';
import { trimValues } from '../../utils/forms';
import { ELEVATOR_TYPE_LABELS, toOptions } from '../../utils/labels';

const TYPE_OPTIONS = toOptions(ELEVATOR_TYPE_LABELS);

const validate = (values) => {
  const errors = {};

  if (!isValidElevatorCode(values.code)) {
    errors.code = 'Introduce un código con el formato ASC-0001';
  }

  if (!ELEVATOR_TYPE_LABELS[values.type]) {
    errors.type = 'Selecciona el tipo de ascensor';
  }

  if (!values.manufacturer.trim()) {
    errors.manufacturer = 'Introduce el fabricante';
  }

  if (!values.model.trim()) {
    errors.model = 'Introduce el modelo';
  }

  return errors;
};

function ElevatorForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    code: initialValues?.code ?? '',
    type: initialValues?.type ?? '',
    manufacturer: initialValues?.manufacturer ?? '',
    model: initialValues?.model ?? '',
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

    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    try {
      await onSubmit(trimValues(values));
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
      <FormField
        id="code"
        name="code"
        label="Código"
        placeholder="ASC-0001"
        maxLength={8}
        value={values.code}
        onChange={handleChange}
        error={errors.code}
      />
      <SelectField
        id="type"
        name="type"
        label="Tipo"
        placeholder="Selecciona un tipo"
        options={TYPE_OPTIONS}
        value={values.type}
        onChange={handleChange}
        error={errors.type}
      />
      <FormField
        id="manufacturer"
        name="manufacturer"
        label="Fabricante"
        value={values.manufacturer}
        onChange={handleChange}
        error={errors.manufacturer}
      />
      <FormField
        id="model"
        name="model"
        label="Modelo"
        value={values.model}
        onChange={handleChange}
        error={errors.model}
      />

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

export default ElevatorForm;
