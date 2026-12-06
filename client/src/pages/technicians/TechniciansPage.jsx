import { useState } from 'react';
import { Link } from 'react-router';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import FormField from '../../components/ui/FormField';
import Pagination from '../../components/ui/Pagination';
import SelectField from '../../components/ui/SelectField';
import { useList } from '../../hooks/useList';
import { deleteTechnician } from '../../services/technicians.service';

const ACTIVE_OPTIONS = [
  { value: 'true', label: 'Activos' },
  { value: 'false', label: 'Inactivos' },
];

function TechniciansPage() {
  const {
    data,
    pagination,
    error,
    isLoading,
    searchParams,
    updateParams,
    reload,
  } = useList('/technicians');
  const [technicianToDelete, setTechnicianToDelete] = useState(null);
  const search = searchParams.get('search') ?? '';
  const active = searchParams.get('active') ?? '';

  const handleSearch = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateParams({ search: formData.get('search').trim() });
  };

  const goToPage = (page) => {
    updateParams({ page: page > 1 ? String(page) : '' });
  };

  const handleDelete = async () => {
    await deleteTechnician(technicianToDelete.id);
    setTechnicianToDelete(null);
    reload();
  };

  return (
    <section className="flex flex-col gap-4">
      <title>Técnicos · Argos</title>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Técnicos</h1>
        <Link
          to="/technicians/new"
          className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
        >
          Nuevo técnico
        </Link>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <form
          onSubmit={handleSearch}
          role="search"
          className="flex flex-1 basis-64 items-end gap-2"
        >
          <div className="flex-1">
            <FormField
              key={search}
              id="search"
              name="search"
              type="search"
              label="Buscar por nombre o email"
              defaultValue={search}
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white"
          >
            Buscar
          </button>
        </form>

        <SelectField
          id="active"
          label="Estado"
          placeholder="Todos"
          options={ACTIVE_OPTIONS}
          value={active}
          onChange={(event) => updateParams({ active: event.target.value })}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {isLoading && data.length === 0 && (
        <p className="text-slate-600">Cargando técnicos...</p>
      )}

      {!isLoading && !error && data.length === 0 && (
        <p className="text-slate-600">No hay técnicos que mostrar.</p>
      )}

      {data.length > 0 && (
        <div className="relative overflow-x-auto overscroll-x-contain rounded-lg bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Nombre
                </th>
                <th scope="col" className="px-4 py-3">
                  Email
                </th>
                <th scope="col" className="px-4 py-3">
                  Estado
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((technician) => (
                <tr key={technician.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{technician.name}</td>
                  <td className="px-4 py-3">
                    <a
                      href={`mailto:${technician.email}`}
                      className="hover:underline"
                    >
                      {technician.email}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        technician.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {technician.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-4">
                      <Link
                        to={`/technicians/${technician.id}/edit`}
                        className="font-medium underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                      >
                        Editar
                        <span className="sr-only"> {technician.name}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setTechnicianToDelete(technician)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Eliminar
                        <span className="sr-only"> {technician.name}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        pagination={pagination}
        isLoading={isLoading}
        itemLabel="técnicos"
        onPageChange={goToPage}
      />

      {technicianToDelete && (
        <ConfirmDialog
          title="Eliminar técnico"
          message={`¿Seguro que quieres eliminar a ${technicianToDelete.name}? Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
          confirmingLabel="Eliminando..."
          onConfirm={handleDelete}
          onCancel={() => setTechnicianToDelete(null)}
        />
      )}
    </section>
  );
}

export default TechniciansPage;
