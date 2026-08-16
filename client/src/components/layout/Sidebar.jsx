import { LayoutDashboard, MapPinned, User, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const getDashboardPath = () => {
    if (user?.role === "admin") return "/admin-dashboard";
    if (user?.role === "driver") return "/driver-dashboard";
    return "/student-dashboard";
  };

  const handleDashboard = () => {
    navigate(getDashboardPath());
  };

  const handleLiveTracking = () => {
    if (user?.role === "admin") {
      navigate("/admin-dashboard/live-tracking");
      return;
    }

    if (user?.role === "student") {
      navigate("/student-dashboard");
      return;
    }

    if (user?.role === "driver") {
      navigate("/driver-dashboard");
    }
  };

  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-5">
      <h1 className="text-3xl font-bold">
        CampusRide
      </h1>

      <p className="text-blue-200 text-sm mt-1">
        Smart Bus Tracking
      </p>

      <nav className="mt-10 space-y-2">
        <button
          type="button"
          onClick={handleDashboard}
          className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-blue-600 transition"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button
          type="button"
          onClick={handleLiveTracking}
          className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-blue-600 transition"
        >
          <MapPinned size={20} />
          Live Tracking
        </button>

        <button
          type="button"
          disabled
          title="Profile coming soon"
          className="flex items-center gap-3 w-full p-3 rounded-lg opacity-70 cursor-not-allowed"
        >
          <User size={20} />
          Profile
        </button>

        <button
          type="button"
          disabled
          title="Settings coming soon"
          className="flex items-center gap-3 w-full p-3 rounded-lg opacity-70 cursor-not-allowed"
        >
          <Settings size={20} />
          Settings
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;