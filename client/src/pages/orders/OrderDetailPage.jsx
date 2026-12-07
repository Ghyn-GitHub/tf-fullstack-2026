import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import ReportDetails from '../../components/orders/ReportDetails';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { useFetch } from '../../hooks/useFetch';
import {
  deleteOrder,
  getOrderById,
  getReport,
  startOrder,
} from '../../services/orders.service';
import { formatDate, formatDateTime } from '../../utils/dates';
import { ORDER_TYPE_LABELS } from '../../utils/labels';

function BackLink() {
  return (
    <Link to="/orders" className="text-sm text-slate-600 hover:underline">
      ← Volver a órdenes
    </Link>
  );
}

// Solo se monta con la orden completada: antes no hay parte que pedir
function OrderReport({ orderId }) {
  const { data: report, error } = useFetch(getReport, orderId);

  if (error) {
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  }

  if (!report) {
    return <p className="text-slate-600">Cargando parte...</p>;
  }

  return <ReportDetails report={report} />;
}

function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: order, error, reload } = useFetch(getOrderById, id);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [startError, setStartError] = useState('');

  const handleStart = async () => {
    setStartError('');
    setIsStarting(true);

    try {
      await startOrder(id);
      reload();
    } catch (err) {
      setStartError(err.message);
    } finally {
      setIsStarting(false);
    }
  };

  const handleDelete = async () => {
    await deleteOrder(id);
    navigate('/orders', { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>{`Orden #${id} · Argos`}</title>
        <BackLink />
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!order) {
    return (
      <section>
        <title>{`Orden #${id} · Argos`}</title>
        <p className="text-slate-600">Cargando orden...</p>
      </section>
    );
  }

  const isPending = order.status === 'pending';
  const isInProgress = order.status === 'in_progress';
  const isCompleted = order.status === 'completed';
  const { elevator, technician } = order;

  return (
    <section className="flex flex-col gap-6">
      <title>{`Orden #${id} · Argos`}</title>
      <div className="flex flex-col gap-1">
        <BackLink />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">Orden #{order.id}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          {!isCompleted && (
            <div className="flex flex-wrap gap-2">
              {isPending && technician && (
                <button
                  type="button"
                  onClick={handleStart}
                  disabled={isStarting}
                  className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700 disabled:opacity-50"
                >
                  {isStarting ? 'Iniciando...' : 'Iniciar'}
                </button>
              )}
              {isInProgress && (
                <Link
                  to={`/orders/${order.id}/report`}
                  className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
                >
                  Registrar parte
                </Link>
              )}
              <Link
                to={`/orders/${order.id}/edit`}
                className="rounded-lg bg-white px-4 py-2 font-medium shadow hover:bg-slate-50"
              >
                Editar
              </Link>
              {isPending && (
                <button
                  type="button"
                  onClick={() => setIsDeleteOpen(true)}
                  className="rounded-lg border border-red-600 px-4 py-2 font-medium text-red-600 hover:bg-red-50"
                >
                  Eliminar
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {startError && (
        <p role="alert" className="text-sm text-red-600">
          {startError}
        </p>
      )}

      {isPending && !technician && (
        <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          Asigna un técnico desde «Editar» para poder iniciar la orden.
        </p>
      )}

      <dl className="grid gap-4 rounded-lg bg-white p-6 shadow sm:grid-cols-2">
        <div>
          <dt className="text-sm text-slate-500">Ascensor</dt>
          <dd className="font-medium">{elevator.code}</dd>
        </div>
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
          <dd className="font-medium">{ORDER_TYPE_LABELS[order.type]}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Fecha programada</dt>
          <dd className="font-medium">
            {formatDate(order.scheduledDate)}
            {order.isOverdue && (
              <span className="ml-2 text-sm text-red-600">Vencida</span>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Técnico</dt>
          <dd className="font-medium">
            {technician ? (
              <>
                {technician.name}
                {!technician.isActive && (
                  <span className="ml-2 text-sm font-normal text-slate-500">
                    (inactivo)
                  </span>
                )}
              </>
            ) : (
              <span className="font-normal text-slate-500">Sin asignar</span>
            )}
          </dd>
        </div>
        {order.completedAt && (
          <div>
            <dt className="text-sm text-slate-500">Completada el</dt>
            <dd className="font-medium">{formatDateTime(order.completedAt)}</dd>
          </div>
        )}
        <div className="sm:col-span-2">
          <dt className="text-sm text-slate-500">Descripción</dt>
          <dd className="whitespace-pre-line">{order.description}</dd>
        </div>
      </dl>

      {isCompleted && <OrderReport orderId={id} />}

      {isDeleteOpen && (
        <ConfirmDialog
          title="Eliminar orden"
          message={`¿Seguro que quieres eliminar la orden #${order.id} del ascensor ${elevator.code}? Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
          confirmingLabel="Eliminando..."
          onConfirm={handleDelete}
          onCancel={() => setIsDeleteOpen(false)}
        />
      )}
    </section>
  );
}

export default OrderDetailPage;
