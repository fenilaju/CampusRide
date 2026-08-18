import { useEffect, useState } from "react";
import {
  Route,
  Pencil,
  Trash2,
  CircleCheck,
  CircleX,
  Plus,
  X,
} from "lucide-react";

const API_BASE_URL = "https://cambusride.onrender.com/api";

function RouteManagement() {
  const [routes, setRoutes] = useState([]);
  const [editingRoute, setEditingRoute] = useState(null);
  const [deletingRoute, setDeletingRoute] = useState(null);

  const [deleteRouteError, setDeleteRouteError] = useState("");
  const [isDeletingRoute, setIsDeletingRoute] = useState(false);

  const [showAddRoute, setShowAddRoute] = useState(false);

  const [newRouteName, setNewRouteName] = useState("");
  const [newRouteNumber, setNewRouteNumber] = useState("");
  const [newStartPoint, setNewStartPoint] = useState("");
  const [newEndPoint, setNewEndPoint] = useState("");
  const [newStatus, setNewStatus] = useState("active");
  const [newStops, setNewStops] = useState([]);

  const [addRouteError, setAddRouteError] = useState("");

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/routes`
      );

      const data = await response.json();

      if (data.success) {
        setRoutes(data.routes);
      }
    } catch (error) {
      console.error("Failed to fetch routes:", error);
    }
  };

  const handleDeleteRoute = async (routeId) => {
    setDeleteRouteError("");
    setIsDeletingRoute(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/routes/${routeId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        setRoutes((currentRoutes) =>
          currentRoutes.filter(
            (route) => route._id !== routeId
          )
        );

        setDeletingRoute(null);
        setDeleteRouteError("");
      } else {
        setDeleteRouteError(
          data.message || "Failed to delete route."
        );
      }
    } catch (error) {
      console.error("Failed to delete route:", error);

      setDeleteRouteError(
        "Unable to connect to server."
      );
    } finally {
      setIsDeletingRoute(false);
    }
  };

  const resetAddRouteForm = () => {
    setNewRouteName("");
    setNewRouteNumber("");
    setNewStartPoint("");
    setNewEndPoint("");
    setNewStatus("active");
    setNewStops([]);
    setAddRouteError("");
  };

  const addNewStop = () => {
    setNewStops((currentStops) => [
      ...currentStops,
      {
        name: "",
        latitude: "",
        longitude: "",
      },
    ]);
  };

  const updateNewStop = (index, field, value) => {
    setNewStops((currentStops) =>
      currentStops.map((stop, stopIndex) =>
        stopIndex === index
          ? {
              ...stop,
              [field]: value,
            }
          : stop
      )
    );
  };

  const removeNewStop = (index) => {
    setNewStops((currentStops) =>
      currentStops.filter(
        (_, stopIndex) => stopIndex !== index
      )
    );
  };

  const addEditStop = () => {
    setEditingRoute((currentRoute) => ({
      ...currentRoute,
      stops: [
        ...(currentRoute?.stops || []),
        {
          name: "",
          latitude: "",
          longitude: "",
        },
      ],
    }));
  };

  const updateEditStop = (index, field, value) => {
    setEditingRoute((currentRoute) => ({
      ...currentRoute,
      stops: (currentRoute.stops || []).map(
        (stop, stopIndex) =>
          stopIndex === index
            ? {
                ...stop,
                [field]: value,
              }
            : stop
      ),
    }));
  };

  const removeEditStop = (index) => {
    setEditingRoute((currentRoute) => ({
      ...currentRoute,
      stops: (currentRoute.stops || []).filter(
        (_, stopIndex) => stopIndex !== index
      ),
    }));
  };

  const validateStops = (stops) => {
    for (const stop of stops) {
      if (!stop.name?.trim()) {
        return "Please enter a name for every stop.";
      }

      if (
        stop.latitude === "" ||
        stop.longitude === ""
      ) {
        return "Please enter latitude and longitude for every stop.";
      }

      const latitude = Number(stop.latitude);
      const longitude = Number(stop.longitude);

      if (
        Number.isNaN(latitude) ||
        Number.isNaN(longitude)
      ) {
        return "Latitude and longitude must be valid numbers.";
      }

      if (latitude < -90 || latitude > 90) {
        return "Latitude must be between -90 and 90.";
      }

      if (longitude < -180 || longitude > 180) {
        return "Longitude must be between -180 and 180.";
      }
    }

    return "";
  };

  const handleCreateRoute = async () => {
    setAddRouteError("");

    if (!newRouteName.trim()) {
      setAddRouteError("Please enter a route name.");
      return;
    }

    if (!newRouteNumber.trim()) {
      setAddRouteError("Please enter a route number.");
      return;
    }

    if (!newStartPoint.trim()) {
      setAddRouteError("Please enter a start point.");
      return;
    }

    if (!newEndPoint.trim()) {
      setAddRouteError("Please enter an end point.");
      return;
    }

    const stopError = validateStops(newStops);

    if (stopError) {
      setAddRouteError(stopError);
      return;
    }

    const formattedStops = newStops.map((stop) => ({
      name: stop.name.trim(),
      latitude: Number(stop.latitude),
      longitude: Number(stop.longitude),
    }));

    try {
      const response = await fetch(
        `${API_BASE_URL}/routes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            routeName: newRouteName.trim(),
            routeNumber: newRouteNumber.trim(),
            startPoint: newStartPoint.trim(),
            endPoint: newEndPoint.trim(),
            stops: formattedStops,
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        await fetchRoutes();

        resetAddRouteForm();
        setShowAddRoute(false);
      } else {
        setAddRouteError(
          data.message || "Failed to create route."
        );
      }
    } catch (error) {
      console.error("Failed to create route:", error);

      setAddRouteError(
        "Unable to connect to server."
      );
    }
  };

  const handleUpdateRoute = async () => {
    if (!editingRoute.routeName.trim()) {
      return;
    }

    const stopError = validateStops(
      editingRoute.stops || []
    );

    if (stopError) {
      return;
    }

    const formattedStops = (
      editingRoute.stops || []
    ).map((stop) => ({
      name: stop.name.trim(),
      latitude: Number(stop.latitude),
      longitude: Number(stop.longitude),
    }));

    try {
      const response = await fetch(
        `${API_BASE_URL}/routes/${editingRoute._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            routeName: editingRoute.routeName.trim(),
            routeNumber:
              editingRoute.routeNumber.trim(),
            startPoint:
              editingRoute.startPoint.trim(),
            endPoint:
              editingRoute.endPoint.trim(),
            stops: formattedStops,
            status: editingRoute.status,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        await fetchRoutes();
        setEditingRoute(null);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error(
        "Failed to update route:",
        error
      );
    }
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Route Management
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage college bus routes and route details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              resetAddRouteForm();
              setShowAddRoute(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Add Route
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
            <Route className="h-6 w-6 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Add Route */}
        {showAddRoute && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Add New Route
                </h3>

                <p className="text-sm text-slate-500">
                  Enter the details of the new bus route.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAddRoute(false);
                  resetAddRouteForm();
                }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-white"
              >
                Cancel
              </button>
            </div>

            {/* Route Name + Number */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Route Name
                </label>

                <input
                  type="text"
                  value={newRouteName}
                  onChange={(e) => {
                    setNewRouteName(e.target.value);
                    setAddRouteError("");
                  }}
                  placeholder="Example: Main Campus Route"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Route Number
                </label>

                <input
                  type="text"
                  value={newRouteNumber}
                  onChange={(e) => {
                    setNewRouteNumber(e.target.value);
                    setAddRouteError("");
                  }}
                  placeholder="Example: R-001"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Start + End */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Start Point
                </label>

                <input
                  type="text"
                  value={newStartPoint}
                  onChange={(e) => {
                    setNewStartPoint(e.target.value);
                    setAddRouteError("");
                  }}
                  placeholder="Example: Mangalam College"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  End Point
                </label>

                <input
                  type="text"
                  value={newEndPoint}
                  onChange={(e) => {
                    setNewEndPoint(e.target.value);
                    setAddRouteError("");
                  }}
                  placeholder="Example: Town Junction"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Status */}
            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Status
              </label>

              <select
                value={newStatus}
                onChange={(e) =>
                  setNewStatus(e.target.value)
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* Stops */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Route Stops
                  </h4>

                  <p className="text-sm text-slate-500">
                    Add stops with their geographic coordinates.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addNewStop}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <Plus className="h-4 w-4" />
                  Add Stop
                </button>
              </div>

              {newStops.length === 0 ? (
                <div className="mt-4 rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center">
                  <p className="text-sm text-slate-400">
                    No stops added yet.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {newStops.map((stop, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-700">
                          Stop {index + 1}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            removeNewStop(index)
                          }
                          className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid gap-3 md:grid-cols-3">
                        <input
                          type="text"
                          value={stop.name}
                          onChange={(e) =>
                            updateNewStop(
                              index,
                              "name",
                              e.target.value
                            )
                          }
                          placeholder="Stop name"
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                        />

                        <input
                          type="number"
                          step="any"
                          value={stop.latitude}
                          onChange={(e) =>
                            updateNewStop(
                              index,
                              "latitude",
                              e.target.value
                            )
                          }
                          placeholder="Latitude"
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                        />

                        <input
                          type="number"
                          step="any"
                          value={stop.longitude}
                          onChange={(e) =>
                            updateNewStop(
                              index,
                              "longitude",
                              e.target.value
                            )
                          }
                          placeholder="Longitude"
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Error */}
            {addRouteError && (
              <p className="mt-3 text-sm font-medium text-red-600">
                {addRouteError}
              </p>
            )}

            {/* Create */}
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleCreateRoute}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Create Route
              </button>
            </div>
          </div>
        )}

        {/* Edit Route */}
        {editingRoute && (
          <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Edit Route
                </h3>

                <p className="text-sm text-slate-500">
                  Updating: {editingRoute.routeNumber}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingRoute(null)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-white"
              >
                Cancel
              </button>
            </div>

            {/* Route Name + Number */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Route Name
                </label>

                <input
                  type="text"
                  value={editingRoute.routeName}
                  onChange={(e) =>
                    setEditingRoute({
                      ...editingRoute,
                      routeName: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Route Number
                </label>

                <input
                  type="text"
                  value={editingRoute.routeNumber}
                  onChange={(e) =>
                    setEditingRoute({
                      ...editingRoute,
                      routeNumber: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Start + End */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Start Point
                </label>

                <input
                  type="text"
                  value={editingRoute.startPoint}
                  onChange={(e) =>
                    setEditingRoute({
                      ...editingRoute,
                      startPoint: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  End Point
                </label>

                <input
                  type="text"
                  value={editingRoute.endPoint}
                  onChange={(e) =>
                    setEditingRoute({
                      ...editingRoute,
                      endPoint: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Status */}
            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Status
              </label>

              <select
                value={editingRoute.status}
                onChange={(e) =>
                  setEditingRoute({
                    ...editingRoute,
                    status: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* Stops */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Route Stops
                  </h4>

                  <p className="text-sm text-slate-500">
                    Manage stops and their coordinates.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addEditStop}
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <Plus className="h-4 w-4" />
                  Add Stop
                </button>
              </div>

              {(editingRoute.stops || []).length === 0 ? (
                <div className="mt-4 rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center">
                  <p className="text-sm text-slate-400">
                    No stops added yet.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {(editingRoute.stops || []).map(
                    (stop, index) => (
                      <div
                        key={stop._id || index}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-700">
                            Stop {index + 1}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              removeEditStop(index)
                            }
                            className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3">
                          <input
                            type="text"
                            value={stop.name || ""}
                            onChange={(e) =>
                              updateEditStop(
                                index,
                                "name",
                                e.target.value
                              )
                            }
                            placeholder="Stop name"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                          />

                          <input
                            type="number"
                            step="any"
                            value={stop.latitude ?? ""}
                            onChange={(e) =>
                              updateEditStop(
                                index,
                                "latitude",
                                e.target.value
                              )
                            }
                            placeholder="Latitude"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                          />

                          <input
                            type="number"
                            step="any"
                            value={stop.longitude ?? ""}
                            onChange={(e) =>
                              updateEditStop(
                                index,
                                "longitude",
                                e.target.value
                              )
                            }
                            placeholder="Longitude"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Save */}
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleUpdateRoute}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Route List */}
        {routes.length === 0 ? (
          <div className="py-10 text-center">
            <Route className="mx-auto h-10 w-10 text-slate-300" />

            <p className="mt-3 font-medium text-slate-600">
              No routes found
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Add a route to start managing your routes.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px]">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Route
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Start
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    End
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Stops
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
                {routes.map((route) => (
                  <tr
                    key={route._id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    {/* Route */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                          <Route className="h-5 w-5 text-blue-600" />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {route.routeName}
                          </p>

                          <p className="text-xs text-slate-400">
                            {route.routeNumber}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Start */}
                    <td className="px-4 py-4">
                      <span className="text-sm text-slate-600">
                        {route.startPoint}
                      </span>
                    </td>

                    {/* End */}
                    <td className="px-4 py-4">
                      <span className="text-sm text-slate-600">
                        {route.endPoint}
                      </span>
                    </td>

                    {/* Stops */}
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {route.stops?.length || 0} Stops
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      {route.status === "active" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          <CircleCheck className="h-3.5 w-3.5" />
                          Active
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
                          onClick={() =>
                            setEditingRoute({
                              ...route,
                              stops: route.stops || [],
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteRouteError("");
                            setDeletingRoute(route);
                          }}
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
      {deletingRoute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50">
                <Trash2 className="h-5 w-5 text-red-600" />
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-800">
                  Delete Route
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-slate-700">
                    {deletingRoute.routeName}
                  </span>
                  ? This action cannot be undone.
                </p>

                {deleteRouteError && (
                  <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {deleteRouteError}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isDeletingRoute}
                onClick={() => {
                  setDeletingRoute(null);
                  setDeleteRouteError("");
                }}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeletingRoute}
                onClick={() =>
                  handleDeleteRoute(deletingRoute._id)
                }
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeletingRoute
                  ? "Deleting..."
                  : "Delete Route"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RouteManagement;