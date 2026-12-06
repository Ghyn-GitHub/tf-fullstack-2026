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
import ElevatorHistoryPage from './pages/elevators/ElevatorHistoryPage';
import TechniciansPage from './pages/technicians/TechniciansPage';
import TechnicianCreatePage from './pages/technicians/TechnicianCreatePage';
import TechnicianEditPage from './pages/technicians/TechnicianEditPage';
import OrdersPage from './pages/orders/OrdersPage';
import OrderCreatePage from './pages/orders/OrderCreatePage';
import OrderDetailPage from './pages/orders/OrderDetailPage';
import OrderEditPage from './pages/orders/OrderEditPage';
import OrderReportPage from './pages/orders/OrderReportPage';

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
          <Route
            path="/elevators/:id/history"
            element={<ElevatorHistoryPage />}
          />
          <Route path="/technicians" element={<TechniciansPage />} />
          <Route path="/technicians/new" element={<TechnicianCreatePage />} />
          <Route
            path="/technicians/:id/edit"
            element={<TechnicianEditPage />}
          />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route path="/orders/:id/edit" element={<OrderEditPage />} />
          <Route path="/orders/:id/report" element={<OrderReportPage />} />
          <Route
            path="/elevators/:elevatorId/orders/new"
            element={<OrderCreatePage />}
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
