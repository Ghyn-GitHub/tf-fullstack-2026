import { Link, useNavigate, useParams } from 'react-router';
import TechnicianForm from '../../components/technicians/TechnicianForm';
import { useFetch } from '../../hooks/useFetch';
import {
  getTechnicianById,
  updateTechnician,
} from '../../services/technicians.service';

function TechnicianEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: technician, error } = useFetch(getTechnicianById, id);

  const handleSubmit = async (values) => {
    await updateTechnician(id, values);
    navigate('/technicians', { replace: true });
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Editar técnico · Argos</title>
        <Link
          to="/technicians"
          className="text-sm text-slate-600 hover:underline"
        >
          ← Volver a técnicos
        </Link>
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!technician) {
    return (
      <section>
        <title>Editar técnico · Argos</title>
        <p className="text-slate-600">Cargando técnico...</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <title>Editar técnico · Argos</title>
      <h1 className="text-2xl font-bold">Editar técnico</h1>
      <TechnicianForm
        initialValues={technician}
        submitLabel="Guardar cambios"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/technicians')}
      />
    </section>
  );
}

export default TechnicianEditPage;
