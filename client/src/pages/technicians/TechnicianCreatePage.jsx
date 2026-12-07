import { useNavigate } from 'react-router';
import TechnicianForm from '../../components/technicians/TechnicianForm';
import { createTechnician } from '../../services/technicians.service';

function TechnicianCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    await createTechnician(values);
    navigate('/technicians', { replace: true });
  };

  return (
    <section className="flex flex-col gap-4">
      <title>Nuevo técnico · Argos</title>
      <h1 className="text-2xl font-bold">Nuevo técnico</h1>
      <TechnicianForm
        submitLabel="Crear técnico"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/technicians')}
      />
    </section>
  );
}

export default TechnicianCreatePage;
