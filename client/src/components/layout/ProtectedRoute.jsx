import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <p role="status" className="p-4 text-center text-slate-500">
        Cargando...
      </p>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
