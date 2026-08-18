import { useEffect, useState } from "react";
import StatCard from "../../components/dashboard/StatCard";
import BusManagement from "../../components/admin/BusManagement";
import RouteManagement from "../../components/admin/RouteManagement";
import UserManagement from "../../components/admin/UserManagement";
import API_BASE_URL from "../../api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalDrivers: 0,
    totalUsers: 0,
    totalBuses: 0,
    totalRoutes: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/users/stats`
        );

        const data = await response.json();

        const busResponse = await fetch(
          `${API_BASE_URL}/api/buses/stats`
        );

        const busData = await busResponse.json();

        const routeResponse = await fetch(
          `${API_BASE_URL}/api/routes/stats`
        );

        const routeData = await routeResponse.json();

        if (data.success) {
          setStats({
            totalStudents: data.stats.totalStudents,
            totalDrivers: data.stats.totalDrivers,
            totalUsers: data.stats.totalUsers,
            totalBuses: busData.success
              ? busData.stats.activeBuses
              : 0,
            totalRoutes: routeData.success
              ? routeData.stats.activeRoutes
              : 0,
          });
        }
      } catch (error) {
        console.error(
          "Failed to fetch admin stats:",
          error
        );
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Manage CampusRide users, buses, routes and system activity.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
        />

        <StatCard
          title="Total Students"
          value={stats.totalStudents}
        />

        <StatCard
          title="Total Drivers"
          value={stats.totalDrivers}
        />

        <StatCard
          title="Active Buses"
          value={stats.totalBuses}
        />

        <StatCard
          title="Active Routes"
          value={stats.totalRoutes}
        />
      </div>

      <div className="mt-8">
        <UserManagement />

        <BusManagement />

        <RouteManagement />
      </div>
    </div>
  );
}

export default AdminDashboard;