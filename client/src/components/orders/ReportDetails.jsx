import { formatDateTime } from '../../utils/dates';

// Convierte la respuesta guardada en texto para mostrarla
const formatAnswer = (field, value) => {
  if (value === undefined || value === null) {
    return null;
  }

  if (field.type === 'boolean') {
    return value ? 'Sí' : 'No';
  }

  return String(value);
};

function ReportDetails({ report }) {
  const { templateSnapshot, answers, notes, submittedAt } = report;

  return (
    <article className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow">
      <header className="flex flex-col gap-1">
        <h2 className="text-xl font-bold">Parte de trabajo</h2>
        <p className="text-sm text-slate-500">
          {templateSnapshot.name} (v{templateSnapshot.version}) · Registrado el{' '}
          {formatDateTime(submittedAt)}
        </p>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2">
        {templateSnapshot.fields.map((field) => {
          const answer = formatAnswer(field, answers[field.key]);

          return (
            <div key={field.key}>
              <dt className="text-sm text-slate-500">{field.label}</dt>
              <dd className="whitespace-pre-line font-medium">
                {answer ?? (
                  <span className="font-normal text-slate-500">
                    Sin respuesta
                  </span>
                )}
              </dd>
            </div>
          );
        })}
        {notes && (
          <div className="sm:col-span-2">
            <dt className="text-sm text-slate-500">Observaciones</dt>
            <dd className="whitespace-pre-line">{notes}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}

export default ReportDetails;
