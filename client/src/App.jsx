import { Routes, Route, Navigate } from 'react-router';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BuildingsPage from './pages/buildings/BuildingsPage';
import BuildingCreatePage from './pages/buildings/BuildingCreatePage';
import BuildingDetailPage from './pages/buildings/BuildingDetailPage';
import BuildingEditPage from './pages/buildings/BuildingEditPage';
import ElevatorsPage from './pages/elevators/ElevatorsPage';
import ElevatorCreatePage from './pages/elevators/ElevatorCreatePage';
import ElevatorEditPage from './pages/elevators/ElevatorEditPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/buildings" element={<BuildingsPage />} />
          <Route path="/buildings/new" element={<BuildingCreatePage />} />
          <Route path="/buildings/:id" element={<BuildingDetailPage />} />
          <Route path="/buildings/:id/edit" element={<BuildingEditPage />} />
          <Route path="/elevators" element={<ElevatorsPage />} />
          <Route
            path="/buildings/:buildingId/elevators/new"
            element={<ElevatorCreatePage />}
          />
          <Route path="/elevators/:id/edit" element={<ElevatorEditPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
