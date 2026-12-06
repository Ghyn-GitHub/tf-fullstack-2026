import { Link, useParams } from 'react-router';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import Pagination from '../../components/ui/Pagination';
import { useList } from '../../hooks/useList';
import { formatDate, formatDateTime } from '../../utils/dates';
import { ELEVATOR_TYPE_LABELS, ORDER_TYPE_LABELS } from '../../utils/labels';

function BackLink() {
  return (
    <Link to="/elevators" className="text-sm text-slate-600 hover:underline">
      ← Volver a ascensores
    </Link>
  );
}

function ElevatorHistoryPage() {
  const { id } = useParams();
  const { data, pagination, extra, error, isLoading, updateParams } = useList(
    `/elevators/${id}/history`,
  );
  const { elevator } = extra;

  const goToPage = (page) => {
    updateParams({ page: page > 1 ? String(page) : '' });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Historial del ascensor · Argos</title>
        <BackLink />
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!elevator) {
    return (
      <section>
        <title>Historial del ascensor · Argos</title>
        <p className="text-slate-600">Cargando historial...</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <title>{`Historial de ${elevator.code} · Argos`}</title>
      <div className="flex flex-col gap-1">
        <BackLink />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Historial de {elevator.code}</h1>
          <Link
            to={`/elevators/${elevator.id}/orders/new`}
            className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
          >
            Nueva orden
          </Link>
        </div>
      </div>

      <dl className="grid gap-4 rounded-lg bg-white p-6 shadow sm:grid-cols-2">
        <div>
          <dt className="text-sm text-slate-500">Edificio</dt>
          <dd className="font-medium">
            <Link
              to={`/buildings/${elevator.building.id}`}
              className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
            >
              {elevator.building.name}
            </Link>
            <span className="block text-sm font-normal text-slate-600">
              {elevator.building.address}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Tipo</dt>
          <dd className="font-medium">{ELEVATOR_TYPE_LABELS[elevator.type]}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Fabricante</dt>
          <dd className="font-medium">{elevator.manufacturer}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Modelo</dt>
          <dd className="font-medium">{elevator.model}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Órdenes de trabajo</h2>

        {!isLoading && data.length === 0 && (
          <p className="text-slate-600">Este ascensor no tiene órdenes.</p>
        )}

        {data.length > 0 && (
          <div className="relative overflow-x-auto overscroll-x-contain rounded-lg bg-white shadow">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Fecha
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Tipo
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Técnico
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Estado
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Parte
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.map((workOrder) => (
                  <tr key={workOrder.id} className="border-t border-slate-100">
                    <td className="whitespace-nowrap px-4 py-3">
                      {formatDate(workOrder.scheduledDate)}
                      {workOrder.isOverdue && (
                        <span className="block text-xs font-medium text-red-600">
                          Vencida
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {ORDER_TYPE_LABELS[workOrder.type]}
                    </td>
                    <td className="px-4 py-3">
                      {workOrder.technician ? (
                        workOrder.technician.name
                      ) : (
                        <span className="text-slate-500">Sin asignar</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={workOrder.status} />
                    </td>
                    <td className="px-4 py-3">
                      {workOrder.report ? (
                        <>
                          {workOrder.report.templateName}
                          <span className="block text-xs text-slate-600">
                            {formatDateTime(workOrder.report.submittedAt)}
                          </span>
                        </>
                      ) : (
                        <span className="text-slate-500">Sin parte</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/orders/${workOrder.id}`}
                        className="font-medium underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                      >
                        Ver
                        <span className="sr-only">
                          {' '}
                          orden del {formatDate(workOrder.scheduledDate)}
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination
          pagination={pagination}
          isLoading={isLoading}
          itemLabel="órdenes"
          onPageChange={goToPage}
        />
      </div>
    </section>
  );
}

export default ElevatorHistoryPage;
