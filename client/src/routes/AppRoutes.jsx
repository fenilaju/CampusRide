import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import StudentLogin from "../pages/StudentLogin";
import DriverLogin from "../pages/DriverLogin";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import AdminLiveTracking from "../pages/dashboard/AdminLiveTracking";
import StudentDashboard from "../pages/dashboard/StudentDashboard";
import DriverDashboard from "../pages/dashboard/DriverDashboard";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/student-login" element={<StudentLogin />} />

      <Route
        path="/student-dashboard"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/driver-login" element={<DriverLogin />} />

      <Route
        path="/driver-dashboard"
        element={
          <ProtectedRoute role="driver">
            <DriverDashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute role="admin">
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="live-tracking" element={<AdminLiveTracking />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;