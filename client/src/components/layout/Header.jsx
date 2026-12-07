import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

const NAV_LINKS = [
  { to: '/', label: 'Panel', end: true },
  { to: '/orders', label: 'Órdenes' },
  { to: '/buildings', label: 'Edificios' },
  { to: '/elevators', label: 'Ascensores' },
  { to: '/technicians', label: 'Técnicos' },
];

const navLinkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm md:py-1.5 ${
    isActive
      ? 'bg-slate-800 font-medium text-white'
      : 'text-slate-300 hover:text-white'
  }`;

function Header() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 p-4">
        <Link to="/" onClick={closeMenu} className="text-xl font-bold">
          Argos
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          aria-label="Menú"
          className="rounded-lg p-1.5 hover:bg-slate-800 md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            {isMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div
          id="main-menu"
          className={`${isMenuOpen ? 'flex' : 'hidden'} w-full flex-col gap-3 md:flex md:w-auto md:flex-1 md:flex-row md:items-center md:justify-between`}
        >
          <nav aria-label="Principal">
            <ul className="flex flex-col gap-1 md:flex-row">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={closeMenu}
                    className={navLinkClass}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-between gap-3 border-t border-slate-700 pt-3 md:border-0 md:pt-0">
            <span className="text-sm text-slate-300">{user.name}</span>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg bg-slate-700 px-3 py-1.5 text-sm hover:bg-slate-600"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
