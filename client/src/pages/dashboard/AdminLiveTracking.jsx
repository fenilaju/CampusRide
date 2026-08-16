import { useEffect, useState } from "react";
import { Bus, MapPinned, RefreshCw } from "lucide-react";

import LiveMap from "../../components/map/LiveMap";
import API_URL from "../../utils/api";

const AdminLiveTracking = () => {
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
      setError("Unable to load live bus locations.");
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
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Live Bus Tracking
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Monitor active college buses in real time.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchActiveBuses}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3">
                <Bus className="h-6 w-6 text-blue-600" />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Active Buses
                </p>

                <p className="text-2xl font-bold text-gray-900">
                  {buses.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3">
                <MapPinned className="h-6 w-6 text-green-600" />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Tracking Status
                </p>

                <p className="text-2xl font-bold text-gray-900">
                  {currentBus ? "LIVE" : "OFFLINE"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Live Bus Location
                </h2>

                <p className="text-sm text-gray-500">
                  {currentBus
                    ? "Showing the latest location received from the driver."
                    : "No active bus is currently transmitting its location."}
                </p>
              </div>

              {currentBus && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  LIVE
                </span>
              )}
            </div>
          </div>

          <div className="h-[500px]">
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <p className="text-sm text-gray-500">
                  Loading live bus location...
                </p>
              </div>
            ) : error ? (
              <div className="flex h-full items-center justify-center">
                <p className="text-sm text-red-500">
                  {error}
                </p>
              </div>
            ) : (
              <LiveMap
                position={busPosition}
                route={currentBus?.route}
              />
            )}
          </div>
        </div>

        {/* Bus Information */}
        {currentBus && (
          <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Active Bus Information
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  Bus Number
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {currentBus.busNumber || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  Driver
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {currentBus.driver?.name || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  Route
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {currentBus.route?.routeNumber || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  Status
                </p>

                <p className="mt-1 font-semibold text-green-600">
                  Active / Live
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminLiveTracking;