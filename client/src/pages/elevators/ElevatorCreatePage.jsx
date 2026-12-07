import { Link, useNavigate, useParams } from 'react-router';
import ElevatorForm from '../../components/elevators/ElevatorForm';
import { useFetch } from '../../hooks/useFetch';
import { getBuildingById } from '../../services/buildings.service';
import { createElevator } from '../../services/elevators.service';

function ElevatorCreatePage() {
  const { buildingId } = useParams();
  const navigate = useNavigate();
  const { data: building, error } = useFetch(getBuildingById, buildingId);
  const buildingPath = `/buildings/${buildingId}`;

  const handleSubmit = async (values) => {
    await createElevator({ ...values, buildingId: Number(buildingId) });
    navigate(buildingPath, { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Nuevo ascensor · Argos</title>
        <Link
          to="/buildings"
          className="text-sm text-slate-600 hover:underline"
        >
          ← Volver a edificios
        </Link>
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!building) {
    return (
      <section>
        <title>Nuevo ascensor · Argos</title>
        <p className="text-slate-600">Cargando edificio...</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <title>Nuevo ascensor · Argos</title>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Nuevo ascensor</h1>
        <p className="text-slate-600">Edificio: {building.name}</p>
      </div>
      <ElevatorForm
        submitLabel="Crear ascensor"
        onSubmit={handleSubmit}
        onCancel={() => navigate(buildingPath)}
      />
    </section>
  );
}

export default ElevatorCreatePage;
