import { useState } from 'react';
import FormField from '../ui/FormField';
import { isValidPhone, isValidPostalCode } from '../../utils/validators';

const validate = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Introduce el nombre del edificio';
  }

  if (!values.address.trim()) {
    errors.address = 'Introduce la dirección';
  }

  if (!isValidPostalCode(values.postalCode)) {
    errors.postalCode = 'Introduce un código postal válido (p. ej. 28001)';
  }

  if (!values.contactName.trim()) {
    errors.contactName = 'Introduce el nombre de contacto';
  }

  if (!isValidPhone(values.contactPhone)) {
    errors.contactPhone =
      'Introduce un teléfono de 9 dígitos que empiece por 6, 7, 8 o 9';
  }

  return errors;
};

const trimValues = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.trim()]),
  );

function BuildingForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    name: initialValues?.name ?? '',
    address: initialValues?.address ?? '',
    postalCode: initialValues?.postalCode ?? '',
    contactName: initialValues?.contactName ?? '',
    contactPhone: initialValues?.contactPhone ?? '',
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
        id="name"
        name="name"
        label="Nombre"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        id="address"
        name="address"
        label="Dirección"
        value={values.address}
        onChange={handleChange}
        error={errors.address}
      />
      <FormField
        id="postalCode"
        name="postalCode"
        label="Código postal"
        inputMode="numeric"
        maxLength={5}
        value={values.postalCode}
        onChange={handleChange}
        error={errors.postalCode}
      />
      <FormField
        id="contactName"
        name="contactName"
        label="Persona de contacto"
        value={values.contactName}
        onChange={handleChange}
        error={errors.contactName}
      />
      <FormField
        id="contactPhone"
        name="contactPhone"
        label="Teléfono de contacto"
        type="tel"
        maxLength={9}
        value={values.contactPhone}
        onChange={handleChange}
        error={errors.contactPhone}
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

export default BuildingForm;
