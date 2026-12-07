import { Link } from 'react-router';
import FormField from '../../components/ui/FormField';
import Pagination from '../../components/ui/Pagination';
import SelectField from '../../components/ui/SelectField';
import { useList } from '../../hooks/useList';
import { ELEVATOR_TYPE_LABELS, toOptions } from '../../utils/labels';

const TYPE_OPTIONS = toOptions(ELEVATOR_TYPE_LABELS);

function ElevatorsPage() {
  const { data, pagination, error, isLoading, searchParams, updateParams } =
    useList('/elevators');
  const search = searchParams.get('search') ?? '';
  const type = searchParams.get('type') ?? '';

  const handleSearch = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateParams({ search: formData.get('search').trim() });
  };

  const goToPage = (page) => {
    updateParams({ page: page > 1 ? String(page) : '' });
  };

  return (
    <section className="flex flex-col gap-4">
      <title>Ascensores · Argos</title>
      <h1 className="text-2xl font-bold">Ascensores</h1>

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
              label="Buscar por código"
              placeholder="ASC-0001"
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
          id="type"
          label="Tipo"
          placeholder="Todos los tipos"
          options={TYPE_OPTIONS}
          value={type}
          onChange={(event) => updateParams({ type: event.target.value })}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {isLoading && data.length === 0 && (
        <p className="text-slate-600">Cargando ascensores...</p>
      )}

      {!isLoading && !error && data.length === 0 && (
        <p className="text-slate-600">No hay ascensores que mostrar.</p>
      )}

      {data.length > 0 && (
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
                  Edificio
                </th>
                <th scope="col" className="px-4 py-3">
                  Fabricante
                </th>
                <th scope="col" className="px-4 py-3">
                  Modelo
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((elevator) => (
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
                  <td className="px-4 py-3">
                    <Link
                      to={`/buildings/${elevator.building.id}`}
                      className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                    >
                      {elevator.building.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{elevator.manufacturer}</td>
                  <td className="px-4 py-3">{elevator.model}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        pagination={pagination}
        isLoading={isLoading}
        itemLabel="ascensores"
        onPageChange={goToPage}
      />
    </section>
  );
}

export default ElevatorsPage;
