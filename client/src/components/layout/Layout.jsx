import { Outlet } from 'react-router';
import Header from './Header';

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-white text-sm font-medium text-slate-900 shadow focus:not-sr-only focus:m-2 focus:self-center focus:px-2 focus:py-0"
      >
        Saltar al contenido
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 p-4 focus:outline-none"
      >
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
