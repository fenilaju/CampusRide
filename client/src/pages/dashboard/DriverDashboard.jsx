import { useEffect, useRef, useState } from "react";
import {
  Bus,
  PlayCircle,
  Square,
  Navigation,
  MapPin,
  Route as RouteIcon,
  CircleCheck,
  History,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import API_URL from "../../utils/api";

function DriverDashboard() {
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [locationMessage, setLocationMessage] = useState("");

  const [trips, setTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(true);
  const [tripsError, setTripsError] = useState("");

  const locationIntervalRef = useRef(null);

  useEffect(() => {
    fetchAssignedBus();
    fetchTripHistory();

    return () => {
      stopLocationTracking();
    };
  }, []);

  /* -----------------------------------------
     GET DRIVER ID
  ------------------------------------------ */

  const getDriverId = () => {
    const authData = localStorage.getItem("campusride_auth");

    if (!authData) {
      return null;
    }

    try {
      const auth = JSON.parse(authData);

      return (
        auth?.user?.id ||
        auth?.user?._id ||
        auth?.id ||
        auth?._id ||
        null
      );
    } catch (error) {
      console.error("Failed to parse authentication data:", error);
      return null;
    }
  };

  /* -----------------------------------------
     FETCH ASSIGNED BUS
  ------------------------------------------ */

  const fetchAssignedBus = async () => {
    try {
      setLoading(true);
      setError("");

      const driverId = getDriverId();

      if (!driverId) {
        setError("Unable to identify logged-in driver.");
        return;
      }

      const response = await fetch(
        `${API_URL}/buses?driver=${driverId}`
      );

      const data = await response.json();

      if (data.success) {
        if (data.buses && data.buses.length > 0) {
          setBus(data.buses[0]);
        } else {
          setBus(null);
          setError("No bus is currently assigned to you.");
        }
      } else {
        setError(data.message || "Failed to load assigned bus.");
      }
    } catch (error) {
      console.error("Failed to fetch assigned bus:", error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  /* -----------------------------------------
     FETCH DRIVER TRIP HISTORY
  ------------------------------------------ */

  const fetchTripHistory = async () => {
    try {
      setTripsLoading(true);
      setTripsError("");

      const driverId = getDriverId();

      if (!driverId) {
        setTripsError("Unable to identify logged-in driver.");
        return;
      }

      const response = await fetch(
        `${API_URL}/trips?driver=${driverId}`
      );

      const data = await response.json();

      if (data.success) {
        setTrips(data.trips || []);
      } else {
        setTripsError(
          data.message || "Failed to fetch trip history."
        );
      }
    } catch (error) {
      console.error("Failed to fetch trip history:", error);

      setTripsError("Unable to load trip history.");
    } finally {
      setTripsLoading(false);
    }
  };

  /* -----------------------------------------
     UPDATE BUS LOCATION
  ------------------------------------------ */

  const updateBusLocation = () => {
    if (!bus?._id) {
      return;
    }

    if (!navigator.geolocation) {
      setLocationMessage(
        "Geolocation is not supported by this browser."
      );
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const response = await fetch(
            `${API_URL}/buses/${bus._id}/location`,
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                latitude,
                longitude,
              }),
            }
          );

          const data = await response.json();

          if (data.success) {
            setBus(data.bus);

            setLocationMessage(
              `Location updated: ${latitude.toFixed(
                6
              )}, ${longitude.toFixed(6)}`
            );
          } else {
            setLocationMessage(
              data.message || "Failed to update location."
            );
          }
        } catch (error) {
          console.error(
            "Failed to update bus location:",
            error
          );

          setLocationMessage(
            "Unable to update location to server."
          );
        } finally {
          setLocationLoading(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);

        setLocationLoading(false);

        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationMessage(
              "Location permission denied. Please allow location access."
            );
            break;

          case error.POSITION_UNAVAILABLE:
            setLocationMessage(
              "Current location is unavailable."
            );
            break;

          case error.TIMEOUT:
            setLocationMessage(
              "Location request timed out."
            );
            break;

          default:
            setLocationMessage(
              "Unable to get current location."
            );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 5000,
      }
    );
  };

  /* -----------------------------------------
     START LOCATION TRACKING
  ------------------------------------------ */

  const startLocationTracking = () => {
    if (!bus?._id) {
      return;
    }

    stopLocationTracking();

    updateBusLocation();

    locationIntervalRef.current = setInterval(() => {
      updateBusLocation();
    }, 10000);
  };

  /* -----------------------------------------
     STOP LOCATION TRACKING
  ------------------------------------------ */

  const stopLocationTracking = () => {
    if (locationIntervalRef.current) {
      clearInterval(locationIntervalRef.current);
      locationIntervalRef.current = null;
    }
  };

  /* -----------------------------------------
     START TRIP
  ------------------------------------------ */

  const handleStartTrip = async () => {
    if (!bus) {
      return;
    }

    if (bus.status === "maintenance") {
      setError(
        "Trip cannot be started while the bus is under maintenance."
      );
      return;
    }

    setActionLoading(true);
    setError("");
    setSuccessMessage("");
    setLocationMessage("");

    try {
      const response = await fetch(
        `${API_URL}/buses/${bus._id}/start`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setBus(data.bus);

        setSuccessMessage(
          "Trip started successfully. Live location tracking started."
        );

        startLocationTracking();

        await fetchTripHistory();
      } else {
        setError(
          data.message || "Failed to start trip."
        );
      }
    } catch (error) {
      console.error("Failed to start trip:", error);

      setError("Unable to connect to server.");
    } finally {
      setActionLoading(false);
    }
  };

  /* -----------------------------------------
     END TRIP
  ------------------------------------------ */

  const handleEndTrip = async () => {
    if (!bus) {
      return;
    }

    setActionLoading(true);
    setError("");
    setSuccessMessage("");
    setLocationMessage("");

    try {
      const response = await fetch(
        `${API_URL}/buses/${bus._id}/end`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        stopLocationTracking();

        setBus(data.bus);

        setSuccessMessage(
          "Trip ended successfully. Location tracking stopped."
        );

        await fetchTripHistory();
      } else {
        setError(
          data.message || "Failed to end trip."
        );
      }
    } catch (error) {
      console.error("Failed to end trip:", error);

      setError("Unable to connect to server.");
    } finally {
      setActionLoading(false);
    }
  };

  /* -----------------------------------------
     STATUS LABEL
  ------------------------------------------ */

  const getStatusLabel = (status) => {
    switch (status) {
      case "active":
        return "Active";

      case "inactive":
        return "Inactive";

      case "maintenance":
        return "Maintenance";

      default:
        return status || "Unknown";
    }
  };

  /* -----------------------------------------
     STATUS CLASS
  ------------------------------------------ */

  const getStatusClass = (status) => {
    switch (status) {
      case "active":
        return "text-green-600";

      case "maintenance":
        return "text-orange-500";

      case "inactive":
        return "text-slate-500";

      default:
        return "text-slate-600";
    }
  };

  /* -----------------------------------------
     FORMAT DATE & TIME
  ------------------------------------------ */

  const formatDateTime = (date) => {
    if (!date) {
      return "—";
    }

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  /* -----------------------------------------
     TRIP STATUS
  ------------------------------------------ */

  const getTripStatusClass = (status) => {
    if (status === "ongoing") {
      return "bg-green-100 text-green-700";
    }

    if (status === "completed") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-slate-100 text-slate-600";
  };

  const isTripActive = bus?.status === "active";

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-slate-800">
          Driver Dashboard
        </h1>

        <p className="mb-8 mt-2 text-slate-600">
          Manage today's bus trip.
        </p>

        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-md">
            <p className="text-slate-500">
              Loading assigned bus...
            </p>
          </div>
        ) : error && !bus ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <p className="font-medium text-red-600">
              {error}
            </p>
          </div>
        ) : bus ? (
          <>
            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <p className="text-sm font-medium text-red-600">
                  {error}
                </p>
              </div>
            )}

            {successMessage && (
              <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                <p className="text-sm font-medium text-emerald-700">
                  {successMessage}
                </p>
              </div>
            )}

            {/* BUS SUMMARY */}

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-6 shadow-md">
                <Bus
                  size={40}
                  className="mb-4 text-blue-600"
                />

                <h2 className="text-xl font-bold text-slate-800">
                  Bus Number
                </h2>

                <p className="mt-2 text-lg font-semibold text-slate-600">
                  {bus.busNumber}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <Navigation
                  size={40}
                  className="mb-4 text-green-600"
                />

                <h2 className="text-xl font-bold text-slate-800">
                  Bus Status
                </h2>

                <p
                  className={`mt-2 font-semibold capitalize ${getStatusClass(
                    bus.status
                  )}`}
                >
                  {getStatusLabel(bus.status)}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <PlayCircle
                  size={40}
                  className="mb-4 text-orange-500"
                />

                <h2 className="text-xl font-bold text-slate-800">
                  Trip
                </h2>

                <p className="mt-2 font-semibold text-slate-600">
                  {isTripActive
                    ? "In Progress"
                    : "Not Started"}
                </p>
              </div>
            </div>

            {/* ASSIGNED ROUTE */}

            <div className="mt-8 rounded-2xl bg-white p-6 shadow-md">
              <div className="flex items-center gap-3">
                <RouteIcon
                  className="text-blue-600"
                  size={28}
                />

                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Assigned Route
                  </h2>

                  <p className="text-sm text-slate-500">
                    Current route assigned to your bus
                  </p>
                </div>
              </div>

              {bus.route ? (
                <>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">
                        Route Name
                      </p>

                      <p className="mt-1 font-semibold text-slate-800">
                        {bus.route.routeName}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">
                        Route Number
                      </p>

                      <p className="mt-1 font-semibold text-slate-800">
                        {bus.route.routeNumber}
                      </p>
                    </div>
                  </div>

                  {bus.route.stops?.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-slate-800">
                        Route Stops
                      </h3>

                      <div className="mt-4 space-y-3">
                        {bus.route.stops.map(
                          (stop, index) => (
                            <div
                              key={stop._id || index}
                              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                            >
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                                {index + 1}
                              </div>

                              <div className="flex-1">
                                <p className="font-semibold text-slate-800">
                                  {stop.name}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                  {stop.latitude},{" "}
                                  {stop.longitude}
                                </p>
                              </div>

                              <CircleCheck className="h-5 w-5 text-emerald-500" />
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className="mt-5 text-sm text-slate-500">
                  No route assigned.
                </p>
              )}
            </div>

            {/* CURRENT LOCATION */}

            <div className="mt-6 rounded-2xl bg-white p-6 shadow-md">
              <div className="flex items-center gap-3">
                <MapPin
                  className="text-red-500"
                  size={26}
                />

                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Current Location
                  </h2>

                  <p className="text-sm text-slate-500">
                    Live bus location
                  </p>
                </div>
              </div>

              {bus.currentLocation?.latitude !== null &&
              bus.currentLocation?.latitude !== undefined &&
              bus.currentLocation?.longitude !== null &&
              bus.currentLocation?.longitude !== undefined ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">
                      Latitude
                    </p>

                    <p className="mt-1 font-semibold text-slate-800">
                      {bus.currentLocation.latitude}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">
                      Longitude
                    </p>

                    <p className="mt-1 font-semibold text-slate-800">
                      {bus.currentLocation.longitude}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500">
                  Location not available yet.
                </p>
              )}

              {locationMessage && (
                <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
                  <p className="text-sm font-medium text-blue-700">
                    {locationMessage}
                  </p>
                </div>
              )}

              {locationLoading && (
                <div className="mt-4 text-sm font-medium text-blue-600">
                  Updating current location...
                </div>
              )}

              {isTripActive && (
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-green-600">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-500" />
                  Live location tracking active
                </div>
              )}
            </div>

            {/* TRIP ACTIONS */}

            <div className="mt-8 flex flex-wrap gap-5">
              <button
                type="button"
                onClick={handleStartTrip}
                disabled={
                  actionLoading ||
                  isTripActive ||
                  bus.status === "maintenance"
                }
                className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <PlayCircle size={22} />

                {actionLoading && !isTripActive
                  ? "Starting..."
                  : "Start Trip"}
              </button>

              <button
                type="button"
                onClick={handleEndTrip}
                disabled={
                  actionLoading || !isTripActive
                }
                className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Square size={22} />

                {actionLoading && isTripActive
                  ? "Ending..."
                  : "End Trip"}
              </button>
            </div>

            {/* TRIP HISTORY */}

            <div className="mt-10 rounded-2xl bg-white shadow-md">
              <div className="border-b border-slate-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                    <History className="h-6 w-6 text-blue-600" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Trip History
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      View your previous and ongoing trips.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {tripsError && (
                  <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                    <p className="text-sm font-medium text-red-600">
                      {tripsError}
                    </p>
                  </div>
                )}

                {tripsLoading ? (
                  <div className="py-10 text-center">
                    <p className="text-sm text-slate-500">
                      Loading trip history...
                    </p>
                  </div>
                ) : trips.length === 0 ? (
                  <div className="py-10 text-center">
                    <History className="mx-auto h-10 w-10 text-slate-300" />

                    <p className="mt-3 font-medium text-slate-600">
                      No trips found
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Your completed trips will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-left">
                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Bus
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Route
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Start Time
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            End Time
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {trips.map((trip) => (
                          <tr
                            key={trip._id}
                            className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                          >
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                                  <Bus className="h-4 w-4 text-blue-600" />
                                </div>

                                <span className="font-semibold text-slate-800">
                                  {trip.bus?.busNumber ||
                                    "N/A"}
                                </span>
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <div>
                                <p className="font-semibold text-slate-800">
                                  {trip.route?.routeNumber ||
                                    "N/A"}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                  {trip.route?.routeName ||
                                    "No route"}
                                </p>
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Clock3 className="h-4 w-4 text-slate-400" />

                                {formatDateTime(
                                  trip.startTime
                                )}
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Clock3 className="h-4 w-4 text-slate-400" />

                                {formatDateTime(
                                  trip.endTime
                                )}
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getTripStatusClass(
                                  trip.status
                                )}`}
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />

                                {trip.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default DriverDashboard;