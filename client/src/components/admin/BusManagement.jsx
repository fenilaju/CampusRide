import { useEffect, useState } from "react";
import {
  Bus,
  User,
  Route,
  CircleCheck,
  CircleX,
  Pencil,
  Trash2,
} from "lucide-react";

import { API_URL } from "../../utils/api";

function BusManagement() {
  const [buses, setBuses] = useState([]);
  const [editingBus, setEditingBus] = useState(null);
  const [deletingBus, setDeletingBus] = useState(null);
  const [deleteBusError, setDeleteBusError] = useState("");

  const [showAddBus, setShowAddBus] = useState(false);
  const [newBusNumber, setNewBusNumber] = useState("");
  const [addBusError, setAddBusError] = useState("");

  const [drivers, setDrivers] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [newDriver, setNewDriver] = useState("");
  const [newRoute, setNewRoute] = useState("");

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await fetch(`${API_URL}/buses`);

        const data = await response.json();

        if (data.success) {
          setBuses(data.buses);
        }
      } catch (error) {
        console.error("Failed to fetch buses:", error);
      }
    };

    const fetchDrivers = async () => {
      try {
        const response = await fetch(`${API_URL}/users?role=driver`);

        const data = await response.json();

        if (data.success) {
          setDrivers(data.users);
        }
      } catch (error) {
        console.error("Failed to fetch drivers:", error);
      }
    };

    const fetchRoutes = async () => {
      try {
        const response = await fetch(`${API_URL}/routes`);

        const data = await response.json();

        if (data.success) {
          setRoutes(data.routes);
        }
      } catch (error) {
        console.error("Failed to fetch routes:", error);
      }
    };

    fetchBuses();
    fetchDrivers();
    fetchRoutes();
  }, []);

  const handleDeleteBus = async (busId) => {
    setDeleteBusError("");

    try {
      const response = await fetch(`${API_URL}/buses/${busId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        setBuses((currentBuses) =>
          currentBuses.filter((bus) => bus._id !== busId)
        );

        setDeletingBus(null);
        setDeleteBusError("");
      } else {
        setDeleteBusError(
          data.message || "Failed to delete bus."
        );
      }
    } catch (error) {
      console.error("Failed to delete bus:", error);

      setDeleteBusError("Unable to connect to server.");
    }
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Bus Management
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage college buses, drivers and routes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setShowAddBus(true);
              setAddBusError("");
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add Bus
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
            <Bus className="h-6 w-6 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Add Bus */}
        {showAddBus && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Add New Bus
                </h3>

                <p className="text-sm text-slate-500">
                  Enter the details of the new college bus.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAddBus(false);
                  setNewBusNumber("");
                  setNewDriver("");
                  setNewRoute("");
                  setAddBusError("");
                }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-white"
              >
                Cancel
              </button>
            </div>

            {/* Bus Number */}
            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Bus Number
              </label>

              <input
                type="text"
                value={newBusNumber}
                onChange={(e) => {
                  setNewBusNumber(e.target.value);
                  setAddBusError("");
                }}
                placeholder="Example: BUS-002"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            {/* Driver + Route */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Driver
                </label>

                <select
                  value={newDriver}
                  onChange={(e) => setNewDriver(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">Select Driver</option>

                  {drivers.map((driver) => (
                    <option key={driver._id} value={driver._id}>
                      {driver.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Route
                </label>

                <select
                  value={newRoute}
                  onChange={(e) => setNewRoute(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">Select Route</option>

                  {routes.map((route) => (
                    <option key={route._id} value={route._id}>
                      {route.routeNumber} - {route.routeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Error */}
            {addBusError && (
              <p className="mt-3 text-sm font-medium text-red-600">
                {addBusError}
              </p>
            )}

            {/* Create */}
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={async () => {
                  if (!newBusNumber.trim()) {
                    setAddBusError("Please enter a bus number.");
                    return;
                  }

                  if (!newDriver) {
                    setAddBusError("Please select a driver.");
                    return;
                  }

                  if (!newRoute) {
                    setAddBusError("Please select a route.");
                    return;
                  }

                  try {
                    const response = await fetch(`${API_URL}/buses`, {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        busNumber: newBusNumber.trim(),
                        driver: newDriver,
                        route: newRoute,
                      }),
                    });

                    const data = await response.json();

                    if (data.success) {
                      const refreshedResponse = await fetch(
                        `${API_URL}/buses`
                      );

                      const refreshedData =
                        await refreshedResponse.json();

                      if (refreshedData.success) {
                        setBuses(refreshedData.buses);
                      }

                      setNewBusNumber("");
                      setNewDriver("");
                      setNewRoute("");
                      setAddBusError("");
                      setShowAddBus(false);
                    } else {
                      setAddBusError(
                        data.message || "Failed to create bus."
                      );
                    }
                  } catch (error) {
                    console.error("Failed to create bus:", error);

                    setAddBusError("Unable to connect to server.");
                  }
                }}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Create Bus
              </button>
            </div>
          </div>
        )}

        {/* Edit Bus */}
        {editingBus && (
          <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Edit Bus
                </h3>

                <p className="text-sm text-slate-500">
                  Updating: {editingBus.busNumber}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingBus(null)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-white"
              >
                Cancel
              </button>
            </div>

            {/* Bus Number + Status */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Bus Number
                </label>

                <input
                  type="text"
                  value={editingBus.busNumber}
                  onChange={(e) =>
                    setEditingBus({
                      ...editingBus,
                      busNumber: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Status
                </label>

                <select
                  value={editingBus.status}
                  onChange={(e) =>
                    setEditingBus({
                      ...editingBus,
                      status: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            </div>

            {/* Driver + Route */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {/* Driver */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Driver
                </label>

                <select
                  value={editingBus.driver?._id || ""}
                  onChange={(e) =>
                    setEditingBus({
                      ...editingBus,
                      driver: e.target.value
                        ? drivers.find(
                            (driver) =>
                              driver._id === e.target.value
                          )
                        : null,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Not Assigned</option>

                  {drivers.map((driver) => (
                    <option
                      key={driver._id}
                      value={driver._id}
                    >
                      {driver.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Route */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Route
                </label>

                <select
                  value={editingBus.route?._id || ""}
                  onChange={(e) =>
                    setEditingBus({
                      ...editingBus,
                      route: e.target.value
                        ? routes.find(
                            (route) =>
                              route._id === e.target.value
                          )
                        : null,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Not Assigned</option>

                  {routes.map((route) => (
                    <option
                      key={route._id}
                      value={route._id}
                    >
                      {route.routeNumber} - {route.routeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Save */}
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={async () => {
                  try {
                    const response = await fetch(
                      `${API_URL}/buses/${editingBus._id}`,
                      {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                          busNumber: editingBus.busNumber,
                          driver:
                            editingBus.driver?._id || null,
                          route:
                            editingBus.route?._id || null,
                          status: editingBus.status,
                        }),
                      }
                    );

                    const data = await response.json();

                    if (data.success) {
                      const refreshedResponse =
                        await fetch(`${API_URL}/buses`);

                      const refreshedData =
                        await refreshedResponse.json();

                      if (refreshedData.success) {
                        setBuses(refreshedData.buses);
                      }

                      setEditingBus(null);
                    } else {
                      console.error(data.message);
                    }
                  } catch (error) {
                    console.error(
                      "Failed to update bus:",
                      error
                    );
                  }
                }}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Bus List */}
        {buses.length === 0 ? (
          <div className="py-10 text-center">
            <Bus className="mx-auto h-10 w-10 text-slate-300" />

            <p className="mt-3 font-medium text-slate-600">
              No buses found
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Add a bus to start managing your fleet.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Bus
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Driver
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Route
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {buses.map((bus) => (
                  <tr
                    key={bus._id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    {/* Bus */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                          <Bus className="h-5 w-5 text-blue-600" />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {bus.busNumber}
                          </p>

                          <p className="text-xs text-slate-400">
                            Bus ID: {bus._id.slice(-6)}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Driver */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-slate-400" />

                        <span className="text-sm text-slate-600">
                          {bus.driver?.name || "Not Assigned"}
                        </span>
                      </div>
                    </td>

                    {/* Route */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Route className="h-4 w-4 text-slate-400" />

                        <span className="text-sm text-slate-600">
                          {bus.route
                            ? `${bus.route.routeNumber} - ${bus.route.routeName}`
                            : "Not Assigned"}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      {bus.status === "active" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          <CircleCheck className="h-3.5 w-3.5" />
                          Active
                        </span>
                      ) : bus.status === "maintenance" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                          <CircleX className="h-3.5 w-3.5" />
                          Maintenance
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          <CircleX className="h-3.5 w-3.5" />
                          Inactive
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4">
                      <div className="flex items-center">
                        <button
                          type="button"
                          onClick={() => setEditingBus(bus)}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeletingBus(bus)}
                          className="ml-2 inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deletingBus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50">
                <Trash2 className="h-5 w-5 text-red-600" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Delete Bus
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-slate-700">
                    {deletingBus.busNumber}
                  </span>
                  ? This action cannot be undone.
                </p>

                {deleteBusError && (
                  <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {deleteBusError}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingBus(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDeleteBus(deletingBus._id)
                }
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Bus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BusManagement;