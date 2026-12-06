import { Link } from 'react-router';
import { useList } from '../../hooks/useList';
import Pagination from '../../components/ui/Pagination';

function BuildingsPage() {
  const { data, pagination, error, isLoading, searchParams, updateParams } =
    useList('/buildings');
  const search = searchParams.get('search') ?? '';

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
      <title>Edificios · Argos</title>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Edificios</h1>
        <Link
          to="/buildings/new"
          className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
        >
          Nuevo edificio
        </Link>
      </div>

      <form onSubmit={handleSearch} role="search" className="flex gap-2">
        <label htmlFor="search" className="sr-only">
          Buscar edificio
        </label>
        <input
          key={search}
          id="search"
          name="search"
          type="search"
          defaultValue={search}
          placeholder="Buscar por nombre o dirección"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white"
        >
          Buscar
        </button>
      </form>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {isLoading && data.length === 0 && (
        <p className="text-slate-600">Cargando edificios...</p>
      )}

      {!isLoading && !error && data.length === 0 && (
        <p className="text-slate-600">No hay edificios que mostrar.</p>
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
                  Dirección
                </th>
                <th scope="col" className="px-4 py-3">
                  C.P.
                </th>
                <th scope="col" className="px-4 py-3">
                  Contacto
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((building) => (
                <tr key={building.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      to={`/buildings/${building.id}`}
                      className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                    >
                      {building.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{building.address}</td>
                  <td className="px-4 py-3">{building.postalCode}</td>
                  <td className="px-4 py-3">
                    {building.contactName} · {building.contactPhone}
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
        itemLabel="edificios"
        onPageChange={goToPage}
      />
    </section>
  );
}

export default BuildingsPage;
