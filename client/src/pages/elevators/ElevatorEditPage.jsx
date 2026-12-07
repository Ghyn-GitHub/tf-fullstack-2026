import { Link, useNavigate, useParams } from 'react-router';
import ElevatorForm from '../../components/elevators/ElevatorForm';
import { useFetch } from '../../hooks/useFetch';
import {
  getElevatorById,
  updateElevator,
} from '../../services/elevators.service';

function ElevatorEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: elevator, error } = useFetch(getElevatorById, id);

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Editar ascensor · Argos</title>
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

  if (!elevator) {
    return (
      <section>
        <title>Editar ascensor · Argos</title>
        <p className="text-slate-600">Cargando ascensor...</p>
      </section>
    );
  }

  const buildingPath = `/buildings/${elevator.building.id}`;

  const handleSubmit = async (values) => {
    await updateElevator(id, values);
    navigate(buildingPath, { replace: true });
  };

  return (
    <section className="flex flex-col gap-4">
      <title>Editar ascensor · Argos</title>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Editar ascensor</h1>
        <p className="text-slate-600">Edificio: {elevator.building.name}</p>
      </div>
      <ElevatorForm
        initialValues={elevator}
        submitLabel="Guardar cambios"
        onSubmit={handleSubmit}
        onCancel={() => navigate(buildingPath)}
      />
    </section>
  );
}

export default ElevatorEditPage;
