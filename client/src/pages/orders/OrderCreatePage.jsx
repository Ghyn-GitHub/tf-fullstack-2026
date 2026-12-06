import { Link, useNavigate, useParams } from 'react-router';
import OrderForm from '../../components/orders/OrderForm';
import { useFetch } from '../../hooks/useFetch';
import { getElevatorById } from '../../services/elevators.service';
import { createOrder } from '../../services/orders.service';
import { getActiveTechnicians } from '../../services/technicians.service';

function OrderCreatePage() {
  const { elevatorId } = useParams();
  const navigate = useNavigate();
  const { data: elevator, error: elevatorError } = useFetch(
    getElevatorById,
    elevatorId,
  );
  const { data: technicians, error: techniciansError } =
    useFetch(getActiveTechnicians);
  const error = elevatorError || techniciansError;

  const handleSubmit = async (values) => {
    const order = await createOrder({
      ...values,
      elevatorId: Number(elevatorId),
    });
    navigate(`/orders/${order.id}`, { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Nueva orden · Argos</title>
        <Link to="/orders" className="text-sm text-slate-600 hover:underline">
          ← Volver a órdenes
        </Link>
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!elevator || !technicians) {
    return (
      <section>
        <title>Nueva orden · Argos</title>
        <p className="text-slate-600">Cargando datos...</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <title>Nueva orden · Argos</title>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Nueva orden</h1>
        <p className="text-slate-600">
          Ascensor {elevator.code} · {elevator.building.name}
        </p>
      </div>
      <OrderForm
        technicians={technicians}
        submitLabel="Crear orden"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/buildings/${elevator.building.id}`)}
      />
    </section>
  );
}

export default OrderCreatePage;
