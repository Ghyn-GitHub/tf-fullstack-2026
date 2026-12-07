import { Navigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/auth/LoginForm';

function LoginPage() {
  const { user, isLoading, login } = useAuth();

  if (isLoading) {
    return null;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <title>Iniciar sesión · Argos</title>
      <section className="w-full max-w-sm rounded-xl bg-white p-6 shadow">
        <h1 className="text-center text-3xl font-bold">Argos</h1>
        <p className="mt-1 mb-6 text-center text-slate-500">
          Inicia sesión para continuar
        </p>
        <LoginForm onSubmit={login} />
      </section>
    </main>
  );
}

export default LoginPage;
