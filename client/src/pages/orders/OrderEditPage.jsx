import { Link, useNavigate, useParams } from 'react-router';
import OrderForm from '../../components/orders/OrderForm';
import { useFetch } from '../../hooks/useFetch';
import { getOrderById, updateOrder } from '../../services/orders.service';
import { getActiveTechnicians } from '../../services/technicians.service';

function OrderEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: order, error: orderError } = useFetch(getOrderById, id);
  const { data: technicians, error: techniciansError } =
    useFetch(getActiveTechnicians);
  const error = orderError || techniciansError;
  const orderPath = `/orders/${id}`;

  const handleSubmit = async (values) => {
    await updateOrder(id, values);
    navigate(orderPath, { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>{`Editar orden #${id} · Argos`}</title>
        <Link to="/orders" className="text-sm text-slate-600 hover:underline">
          ← Volver a órdenes
        </Link>
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!order || !technicians) {
    return (
      <section>
        <title>{`Editar orden #${id} · Argos`}</title>
        <p className="text-slate-600">Cargando datos...</p>
      </section>
    );
  }

  if (order.status === 'completed') {
    return (
      <section className="flex flex-col gap-4">
        <title>{`Editar orden #${id} · Argos`}</title>
        <Link to={orderPath} className="text-sm text-slate-600 hover:underline">
          ← Volver a la orden
        </Link>
        <p className="text-slate-600">
          Esta orden está completada y ya no se puede modificar.
        </p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <title>{`Editar orden #${id} · Argos`}</title>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Editar orden #{order.id}</h1>
        <p className="text-slate-600">
          Ascensor {order.elevator.code} · {order.elevator.building.name}
        </p>
      </div>
      <OrderForm
        initialValues={order}
        technicians={technicians}
        submitLabel="Guardar cambios"
        onSubmit={handleSubmit}
        onCancel={() => navigate(orderPath)}
      />
    </section>
  );
}

export default OrderEditPage;
