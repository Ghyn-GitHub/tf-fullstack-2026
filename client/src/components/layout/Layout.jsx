import { Outlet } from 'react-router';
import Header from './Header';

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
