import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { AuthProvider } from "./hooks/useAuth.jsx";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import RateManagement from "./pages/admin/RateManagement";
import ScanPage from "./pages/customer/ScanPage";
import StaffPanel from "./pages/staff/StaffPanel";

export default function App() {
  const location = useLocation();

  return (
    <AuthProvider>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/rates" element={<ProtectedRoute allowedRoles={["admin"]}><RateManagement /></ProtectedRoute>} />
          <Route path="/staff/panel" element={<ProtectedRoute allowedRoles={["admin", "staff"]}><StaffPanel /></ProtectedRoute>} />
          <Route path="/scan" element={<ScanPage />} />
          <Route path="/scan/:sku" element={<ScanPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AnimatePresence>
    </AuthProvider>
  );
}
