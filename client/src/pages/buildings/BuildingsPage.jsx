import { Link } from 'react-router';
import { useList } from '../../hooks/useList';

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
        <div className="overflow-x-auto rounded-lg bg-white shadow">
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

      {pagination && pagination.totalPages > 1 && (
        <nav
          aria-label="Paginación"
          className="flex items-center justify-between text-sm"
        >
          <button
            type="button"
            onClick={() => goToPage(pagination.page - 1)}
            disabled={isLoading || pagination.page <= 1}
            className="rounded-lg bg-white px-3 py-1.5 shadow disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-slate-600">
            Página {pagination.page} de {pagination.totalPages} (
            {pagination.total} edificios)
          </span>
          <button
            type="button"
            onClick={() => goToPage(pagination.page + 1)}
            disabled={isLoading || pagination.page >= pagination.totalPages}
            className="rounded-lg bg-white px-3 py-1.5 shadow disabled:opacity-50"
          >
            Siguiente
          </button>
        </nav>
      )}
    </section>
  );
}

export default BuildingsPage;
