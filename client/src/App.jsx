import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [status, setStatus] = useState('Conectando con la API...');

  useEffect(() => {
    const checkApi = async () => {
      try {
        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }

        const data = await response.json();
        setStatus(
          data.status === 'ok' ? 'API conectada' : 'Respuesta inesperada',
        );
      } catch (error) {
        console.error(error);
        setStatus('No se pudo conectar con la API');
      }
    };

    checkApi();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-4 text-white">
      <h1 className="text-4xl font-bold md:text-6xl">Argos</h1>
      <p className="mt-4 text-center text-slate-300">
        Todos tus ascensores, a la vista
      </p>
      <p className="mt-8 rounded-lg bg-slate-800 px-4 py-2" role="status">
        {status}
      </p>
    </main>
  );
}

export default App;
