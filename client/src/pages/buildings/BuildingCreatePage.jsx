import { useNavigate } from 'react-router';
import BuildingForm from '../../components/buildings/BuildingForm';
import { createBuilding } from '../../services/buildings.service';

function BuildingCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    await createBuilding(values);
    navigate('/buildings');
  };

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Nuevo edificio</h1>
      <BuildingForm
        submitLabel="Crear edificio"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/buildings')}
      />
    </section>
  );
}

export default BuildingCreatePage;
