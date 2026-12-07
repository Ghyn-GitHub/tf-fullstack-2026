import { Link, useNavigate, useParams } from 'react-router';
import ReportForm from '../../components/orders/ReportForm';
import { useFetch } from '../../hooks/useFetch';
import {
  getOrderById,
  getOrderTemplate,
  registerReport,
} from '../../services/orders.service';

function OrderReportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: order, error: orderError } = useFetch(getOrderById, id);
  const { data: template, error: templateError } = useFetch(
    getOrderTemplate,
    id,
  );
  const error = orderError || templateError;
  const orderPath = `/orders/${id}`;

  const handleSubmit = async (report) => {
    await registerReport(id, report);
    navigate(orderPath, { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>{`Parte de la orden #${id} · Argos`}</title>
        <Link to={orderPath} className="text-sm text-slate-600 hover:underline">
          ← Volver a la orden
        </Link>
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!order || !template) {
    return (
      <section>
        <title>{`Parte de la orden #${id} · Argos`}</title>
        <p className="text-slate-600">Cargando datos...</p>
      </section>
    );
  }

  if (order.status !== 'in_progress') {
    return (
      <section className="flex flex-col gap-4">
        <title>{`Parte de la orden #${id} · Argos`}</title>
        <Link to={orderPath} className="text-sm text-slate-600 hover:underline">
          ← Volver a la orden
        </Link>
        <p className="text-slate-600">
          Solo se puede registrar el parte de una orden en curso.
        </p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <title>{`Parte de la orden #${id} · Argos`}</title>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Parte de la orden #{order.id}</h1>
        <p className="text-slate-600">
          Ascensor {order.elevator.code} · {order.elevator.building.name}
        </p>
        <p className="text-sm text-slate-500">
          Checklist: {template.name} (v{template.version})
        </p>
      </div>
      <ReportForm
        fields={template.fields}
        onSubmit={handleSubmit}
        onCancel={() => navigate(orderPath)}
      />
    </section>
  );
}

export default OrderReportPage;
