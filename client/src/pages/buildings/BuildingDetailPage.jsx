import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { useFetch } from '../../hooks/useFetch';
import {
  deleteBuilding,
  getBuildingById,
} from '../../services/buildings.service';
import { deleteElevator } from '../../services/elevators.service';
import { ELEVATOR_TYPE_LABELS } from '../../utils/labels';

function BackLink() {
  return (
    <Link to="/buildings" className="text-sm text-slate-600 hover:underline">
      ← Volver a edificios
    </Link>
  );
}

function BuildingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: building, error, reload } = useFetch(getBuildingById, id);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [elevatorToDelete, setElevatorToDelete] = useState(null);

  const handleDelete = async () => {
    await deleteBuilding(id);
    navigate('/buildings', { replace: true });
  };

  const handleDeleteElevator = async () => {
    await deleteElevator(elevatorToDelete.id);
    setElevatorToDelete(null);
    reload();
  };

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <title>Edificio · Argos</title>
        <BackLink />
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </section>
    );
  }

  if (!building) {
    return (
      <section>
        <title>Edificio · Argos</title>
        <p className="text-slate-600">Cargando edificio...</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <title>{`${building.name} · Argos`}</title>
      <div className="flex flex-col gap-1">
        <BackLink />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">{building.name}</h1>
          <div className="flex gap-2">
            <Link
              to={`/buildings/${building.id}/edit`}
              className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
            >
              Editar
            </Link>
            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="rounded-lg border border-red-600 px-4 py-2 font-medium text-red-600 hover:bg-red-50"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>

      <dl className="grid gap-4 rounded-lg bg-white p-6 shadow sm:grid-cols-2">
        <div>
          <dt className="text-sm text-slate-500">Dirección</dt>
          <dd className="font-medium">{building.address}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Código postal</dt>
          <dd className="font-medium">{building.postalCode}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Persona de contacto</dt>
          <dd className="font-medium">{building.contactName}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Teléfono de contacto</dt>
          <dd className="font-medium">
            <a
              href={`tel:${building.contactPhone}`}
              className="hover:underline"
            >
              {building.contactPhone}
            </a>
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Ascensores</h2>
          <Link
            to={`/buildings/${building.id}/elevators/new`}
            className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium shadow hover:bg-slate-50"
          >
            Añadir ascensor
          </Link>
        </div>

        {building.elevators.length === 0 ? (
          <p className="text-slate-600">Este edificio no tiene ascensores.</p>
        ) : (
          <div className="relative overflow-x-auto overscroll-x-contain rounded-lg bg-white shadow">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Código
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Tipo
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Fabricante
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Modelo
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {building.elevators.map((elevator) => (
                  <tr key={elevator.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium">
                      <Link
                        to={`/elevators/${elevator.id}/history`}
                        className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                      >
                        {elevator.code}
                        <span className="sr-only"> (ver historial)</span>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      {ELEVATOR_TYPE_LABELS[elevator.type]}
                    </td>
                    <td className="px-4 py-3">{elevator.manufacturer}</td>
                    <td className="px-4 py-3">{elevator.model}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-4">
                        <Link
                          to={`/elevators/${elevator.id}/orders/new`}
                          className="font-medium underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                        >
                          Nueva orden
                          <span className="sr-only"> para {elevator.code}</span>
                        </Link>
                        <Link
                          to={`/elevators/${elevator.id}/edit`}
                          className="font-medium underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                        >
                          Editar
                          <span className="sr-only"> {elevator.code}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setElevatorToDelete(elevator)}
                          className="font-medium text-red-600 hover:underline"
                        >
                          Eliminar
                          <span className="sr-only"> {elevator.code}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isDeleteOpen && (
        <ConfirmDialog
          title="Eliminar edificio"
          message={`¿Seguro que quieres eliminar «${building.name}»? Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
          confirmingLabel="Eliminando..."
          onConfirm={handleDelete}
          onCancel={() => setIsDeleteOpen(false)}
        />
      )}

      {elevatorToDelete && (
        <ConfirmDialog
          title="Eliminar ascensor"
          message={`¿Seguro que quieres eliminar el ascensor ${elevatorToDelete.code}? Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
          confirmingLabel="Eliminando..."
          onConfirm={handleDeleteElevator}
          onCancel={() => setElevatorToDelete(null)}
        />
      )}
    </section>
  );
}

export default BuildingDetailPage;
