import { useState } from 'react';
import FormField from '../ui/FormField';
import SelectField from '../ui/SelectField';

const MAX_TEXT_LENGTH = 1000;

const BOOLEAN_OPTIONS = [
  { value: 'yes', label: 'Sí' },
  { value: 'no', label: 'No' },
];

const textareaClass = (error) =>
  `rounded-lg border bg-white px-3 py-2 ${
    error ? 'border-red-500' : 'border-slate-300'
  }`;

const validate = (fields, values) => {
  const errors = {};

  for (const field of fields) {
    if (field.required && !values[field.key].trim()) {
      errors[field.key] = 'Esta pregunta es obligatoria';
    }
  }

  return errors;
};

// Pasa el texto del formulario al tipo que espera la plantilla
const toAnswer = (field, value) => {
  if (field.type === 'boolean') {
    return value === 'yes';
  }

  if (field.type === 'number') {
    return Number(value);
  }

  return value;
};

const buildAnswers = (fields, values) => {
  const answers = {};

  for (const field of fields) {
    const value = values[field.key].trim();

    if (value) {
      answers[field.key] = toAnswer(field, value);
    }
  }

  return answers;
};

function ReportField({ field, value, error, onChange }) {
  const errorId = `${field.key}-error`;
  const label = field.required ? `${field.label} *` : field.label;

  if (field.type === 'boolean') {
    return (
      <fieldset
        aria-describedby={error ? errorId : undefined}
        className="flex flex-col gap-1"
      >
        <legend className="text-sm font-medium">{label}</legend>
        <div className="flex gap-6">
          {BOOLEAN_OPTIONS.map((option) => (
            <label key={option.value} className="flex items-center gap-2">
              <input
                type="radio"
                name={field.key}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
              />
              {option.label}
            </label>
          ))}
        </div>
        {error && (
          <p id={errorId} className="text-sm text-red-600">
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  if (field.type === 'select') {
    return (
      <SelectField
        id={field.key}
        name={field.key}
        label={label}
        placeholder="Selecciona una opción"
        options={field.options.map((option) => ({
          value: option,
          label: option,
        }))}
        value={value}
        onChange={onChange}
        error={error}
      />
    );
  }

  if (field.type === 'number') {
    return (
      <FormField
        id={field.key}
        name={field.key}
        label={label}
        type="number"
        step="any"
        value={value}
        onChange={onChange}
        error={error}
      />
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={field.key} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={field.key}
        name={field.key}
        rows={3}
        maxLength={MAX_TEXT_LENGTH}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={textareaClass(error)}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function ReportForm({ fields, onSubmit, onCancel }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((field) => [field.key, ''])),
  );
  const [notes, setNotes] = useState('');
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

    const newErrors = validate(fields, values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    try {
      await onSubmit({
        answers: buildAnswers(fields, values),
        notes: notes.trim() || undefined,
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
      className="flex max-w-xl flex-col gap-5 rounded-lg bg-white p-6 shadow"
    >
      <p className="text-sm text-slate-500">
        Los campos con * son obligatorios.
      </p>

      {fields.map((field) => (
        <ReportField
          key={field.key}
          field={field}
          value={values[field.key]}
          error={errors[field.key]}
          onChange={handleChange}
        />
      ))}

      <div className="flex flex-col gap-1">
        <label htmlFor="report-notes" className="text-sm font-medium">
          Observaciones
        </label>
        <textarea
          id="report-notes"
          rows={3}
          maxLength={MAX_TEXT_LENGTH}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className={textareaClass()}
        />
      </div>

      <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        Al registrar el parte, la orden pasa a completada y ya no se puede
        editar.
      </p>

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
          {isSubmitting ? 'Registrando...' : 'Registrar parte'}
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

export default ReportForm;
