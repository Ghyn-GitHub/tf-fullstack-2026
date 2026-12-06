import { Link } from 'react-router';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import Pagination from '../../components/ui/Pagination';
import SelectField from '../../components/ui/SelectField';
import { useList } from '../../hooks/useList';
import { formatDate } from '../../utils/dates';
import {
  ORDER_STATUS_LABELS,
  ORDER_TYPE_LABELS,
  toOptions,
} from '../../utils/labels';

const STATUS_OPTIONS = toOptions(ORDER_STATUS_LABELS);
const TYPE_OPTIONS = toOptions(ORDER_TYPE_LABELS);
const SORT_OPTIONS = [
  { value: '', label: 'Ascendente' },
  { value: 'desc', label: 'Descendente' },
];

function OrdersPage() {
  const { data, pagination, error, isLoading, searchParams, updateParams } =
    useList('/work-orders');
  const status = searchParams.get('status') ?? '';
  const type = searchParams.get('type') ?? '';
  const order = searchParams.get('order') ?? '';
  const overdue = searchParams.get('overdue') === 'true';

  const goToPage = (page) => {
    updateParams({ page: page > 1 ? String(page) : '' });
  };

  return (
    <section className="flex flex-col gap-4">
      <title>Órdenes · Argos</title>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Órdenes de trabajo</h1>
        <p className="text-slate-600">
          Para crear una orden, ve a{' '}
          <Link
            to="/buildings"
            className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
          >
            Edificios
          </Link>{' '}
          y pulsa «Nueva orden» en el ascensor.
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <SelectField
          id="status"
          label="Estado"
          placeholder="Todos los estados"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(event) => updateParams({ status: event.target.value })}
        />
        <SelectField
          id="type"
          label="Tipo"
          placeholder="Todos los tipos"
          options={TYPE_OPTIONS}
          value={type}
          onChange={(event) => updateParams({ type: event.target.value })}
        />
        <SelectField
          id="order"
          label="Fecha programada"
          options={SORT_OPTIONS}
          value={order}
          onChange={(event) => updateParams({ order: event.target.value })}
        />
        <label
          htmlFor="overdue"
          className="flex items-center gap-2 py-2 text-sm font-medium"
        >
          <input
            id="overdue"
            type="checkbox"
            checked={overdue}
            onChange={(event) =>
              updateParams({ overdue: event.target.checked ? 'true' : '' })
            }
            className="h-4 w-4"
          />
          Solo vencidas
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {isLoading && data.length === 0 && (
        <p className="text-slate-600">Cargando órdenes...</p>
      )}

      {!isLoading && !error && data.length === 0 && (
        <p className="text-slate-600">No hay órdenes que mostrar.</p>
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

      <Pagination
        pagination={pagination}
        isLoading={isLoading}
        itemLabel="órdenes"
        onPageChange={goToPage}
      />
    </section>
  );
}

export default OrdersPage;
