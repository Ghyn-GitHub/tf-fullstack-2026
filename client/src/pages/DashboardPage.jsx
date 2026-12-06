import { Link } from 'react-router';
import SummaryCard from '../components/dashboard/SummaryCard';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import { useFetch } from '../hooks/useFetch';
import { getDashboard } from '../services/dashboard.service';
import { formatDate } from '../utils/dates';
import { ORDER_TYPE_LABELS } from '../utils/labels';

function DashboardPage() {
  const { data, error } = useFetch(getDashboard);

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Panel · Argos</title>
        <h1 className="text-2xl font-bold">Panel de control</h1>
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!data) {
    return (
      <section>
        <title>Panel · Argos</title>
        <p className="text-slate-600">Cargando panel...</p>
      </section>
    );
  }

  const { summary, attention } = data;

  return (
    <section className="flex flex-col gap-6">
      <title>Panel · Argos</title>
      <h1 className="text-2xl font-bold">Panel de control</h1>

      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Resumen</h2>
        <ul className="grid auto-rows-fr grid-cols-2 gap-4 lg:grid-cols-4">
          <li>
            <SummaryCard
              label="Pendientes"
              value={summary.pending}
              to="/orders?status=pending"
            />
          </li>
          <li>
            <SummaryCard
              label="En curso"
              value={summary.inProgress}
              to="/orders?status=in_progress"
            />
          </li>
          <li>
            <SummaryCard
              label="Vencidas"
              value={summary.overdue}
              to="/orders?overdue=true"
              isAlert
            />
          </li>
          <li>
            <SummaryCard
              label="Completadas este mes"
              value={summary.completedThisMonth}
            />
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold">Requieren atención</h2>
          <p className="text-sm text-slate-600">
            Averías abiertas y órdenes vencidas, de la más antigua a la más
            reciente (máximo 10).
          </p>
        </div>

        {attention.length === 0 ? (
          <p className="text-slate-600">
            No hay órdenes que requieran atención.
          </p>
        ) : (
          <div className="relative overflow-x-auto overscroll-x-contain rounded-lg bg-white shadow">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Fecha
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Ascensor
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
                  <th scope="col" className="px-4 py-3 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {attention.map((workOrder) => (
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
                      <span className="font-medium">
                        {workOrder.elevator.code}
                      </span>
                      <span className="block text-xs text-slate-600">
                        {workOrder.elevator.building.name}
                      </span>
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
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/orders/${workOrder.id}`}
                        className="font-medium underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                      >
                        Ver
                        <span className="sr-only">
                          {' '}
                          orden de {workOrder.elevator.code}
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default DashboardPage;
