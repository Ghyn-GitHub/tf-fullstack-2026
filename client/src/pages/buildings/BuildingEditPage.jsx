import { Link, useNavigate, useParams } from 'react-router';
import BuildingForm from '../../components/buildings/BuildingForm';
import { useFetch } from '../../hooks/useFetch';
import {
  getBuildingById,
  updateBuilding,
} from '../../services/buildings.service';

function BuildingEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: building, error } = useFetch(getBuildingById, id);

  const handleSubmit = async (values) => {
    await updateBuilding(id, values);
    navigate(`/buildings/${id}`, { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Editar edificio · Argos</title>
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
        <title>Editar edificio · Argos</title>
        <p className="text-slate-600">Cargando edificio...</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <title>Editar edificio · Argos</title>
      <h1 className="text-2xl font-bold">Editar edificio</h1>
      <BuildingForm
        initialValues={building}
        submitLabel="Guardar cambios"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/buildings/${id}`)}
      />
    </section>
  );
}

export default BuildingEditPage;
