import { useState } from 'react';
import FormField from '../ui/FormField';
import { isValidEmail } from '../../utils/validators';
import { trimValues } from '../../utils/forms';

const validate = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Introduce el nombre del técnico';
  }

  if (!isValidEmail(values.email)) {
    errors.email = 'Introduce un email válido';
  }

  return errors;
};

function TechnicianForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    name: initialValues?.name ?? '',
    email: initialValues?.email ?? '',
    isActive: initialValues?.isActive ?? true,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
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
      const { isActive, ...textValues } = values;
      await onSubmit({ ...trimValues(textValues), isActive });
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
        id="name"
        name="name"
        label="Nombre"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        id="email"
        name="email"
        label="Email"
        type="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />

      <label
        htmlFor="isActive"
        className="flex items-center gap-2 text-sm font-medium"
      >
        <input
          id="isActive"
          name="isActive"
          type="checkbox"
          checked={values.isActive}
          onChange={handleChange}
          className="h-4 w-4"
        />
        Técnico activo
      </label>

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

export default TechnicianForm;
