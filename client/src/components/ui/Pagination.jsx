function Pagination({ pagination, isLoading, itemLabel, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  const { page, totalPages, total } = pagination;

  return (
    <nav
      aria-label="Paginación"
      className="flex items-center justify-between gap-3 text-sm"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={isLoading || page <= 1}
        className="shrink-0 rounded-lg bg-white px-3 py-1.5 shadow disabled:opacity-50"
      >
        Anterior
      </button>
      <p className="text-center text-slate-600">
        Página {page} de {totalPages}{' '}
        <span className="block sm:inline">
          ({total} {itemLabel})
        </span>
      </p>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={isLoading || page >= totalPages}
        className="shrink-0 rounded-lg bg-white px-3 py-1.5 shadow disabled:opacity-50"
      >
        Siguiente
      </button>
    </nav>
  );
}

export default Pagination;
