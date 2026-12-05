import { Link } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold">
          Argos
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-slate-300 sm:inline">
            {user.name}
          </span>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg bg-slate-700 px-3 py-1.5 text-sm hover:bg-slate-600"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
