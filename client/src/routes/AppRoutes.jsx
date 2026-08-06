import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import StudentLogin from "../pages/StudentLogin";
import DriverLogin from "../pages/DriverLogin";
import AdminLogin from "../pages/AdminLogin";
import StudentDashboard from "../pages/dashboard/StudentDashboard";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/driver-login" element={<DriverLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;