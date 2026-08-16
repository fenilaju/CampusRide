import { useEffect, useState } from "react";
import { Bus, Clock3, MapPinned } from "lucide-react";

import TopBar from "../../components/layout/TopBar";
import StatCard from "../../components/dashboard/StatCard";
import BusInfoCard from "../../components/dashboard/BusInfoCard";
import LiveMap from "../../components/map/LiveMap";
import API_URL from "../../utils/api";

const StudentDashboard = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchActiveBuses = async () => {
    try {
      const response = await fetch(`${API_URL}/buses`);

      if (!response.ok) {
        throw new Error("Failed to fetch buses");
      }

      const data = await response.json();

      const allBuses = data.buses || data.data || [];

      const activeBuses = allBuses.filter(
        (bus) =>
          bus.status === "active" &&
          bus.currentLocation &&
          typeof bus.currentLocation.latitude === "number" &&
          typeof bus.currentLocation.longitude === "number"
      );

      setBuses(activeBuses);
      setError("");
    } catch (err) {
      console.error("Error fetching active buses:", err);
      setError("Unable to load live bus location.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActiveBuses();

    const interval = setInterval(() => {
      fetchActiveBuses();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const currentBus = buses.length > 0 ? buses[0] : null;

  const busPosition = currentBus
    ? [
        currentBus.currentLocation.latitude,
        currentBus.currentLocation.longitude,
      ]
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Student Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Track your college bus in real time.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatCard
            title="Live Buses"
            value={buses.length}
            icon={<Bus className="h-5 w-5" />}
          />

          <StatCard
            title="Bus Status"
            value={currentBus ? "Live" : "Offline"}
            icon={<Clock3 className="h-5 w-5" />}
          />

          <StatCard
            title="Route"
            value={currentBus?.route?.routeNumber || "—"}
            icon={<MapPinned className="h-5 w-5" />}
          />
        </div>

        {/* Main Content */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Map */}
          <div className="overflow-hidden rounded-xl bg-white shadow-sm lg:col-span-2">
            <div className="border-b border-gray-100 px-5 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Live Bus Location
                  </h2>

                  <p className="text-sm text-gray-500">
                    {currentBus
                      ? "Showing the latest bus location from the server."
                      : "No active bus is currently available."}
                  </p>
                </div>

                {currentBus && (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    LIVE
                  </span>
                )}
              </div>
            </div>

            <div className="h-[450px]">
              <LiveMap
                position={busPosition}
                route={currentBus?.route}
              />
            </div>
          </div>

          {/* Bus Information */}
          <div>
            {loading ? (
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">
                  Loading live bus information...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-red-500">{error}</p>
              </div>
            ) : currentBus ? (
              <BusInfoCard
                bus={{
                  ...currentBus,
                  stop: "Live Location",
                  eta: "Live",
                }}
              />
            ) : (
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="rounded-lg bg-gray-100 p-2">
                    <Bus className="h-5 w-5 text-gray-500" />
                  </div>

                  <h2 className="font-semibold text-gray-900">
                    No Active Bus
                  </h2>
                </div>

                <p className="text-sm text-gray-500">
                  There is currently no active bus transmitting its location.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Coordinates */}
        {currentBus && (
          <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              Current Bus Location
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  Latitude
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {currentBus.currentLocation.latitude.toFixed(6)}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  Longitude
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {currentBus.currentLocation.longitude.toFixed(6)}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentDashboard;