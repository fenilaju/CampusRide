import { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  Pencil,
  Trash2,
  CircleCheck,
  X,
} from "lucide-react";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [roleFilter, setRoleFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [routesLoading, setRoutesLoading] = useState(true);

  const [showAddUser, setShowAddUser] = useState(false);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("student");
  const [newAssignedRoute, setNewAssignedRoute] = useState("");

  const [editingUser, setEditingUser] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editRole, setEditRole] = useState("student");
  const [editAssignedRoute, setEditAssignedRoute] = useState("");

  const [deletingUser, setDeletingUser] = useState(null);

  const [error, setError] = useState("");
  const [editError, setEditError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [roleFilter]);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);

    try {
      const url =
        roleFilter === "all"
          ? "http://localhost:5000/api/users"
          : `http://localhost:5000/api/users?role=${roleFilter}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRoutes = async () => {
    setRoutesLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/routes"
      );

      const data = await response.json();

      if (data.success) {
        setRoutes(data.routes || []);
      }
    } catch (error) {
      console.error("Failed to fetch routes:", error);
    } finally {
      setRoutesLoading(false);
    }
  };

  const resetForm = () => {
    setNewName("");
    setNewEmail("");
    setNewPassword("");
    setNewRole("student");
    setNewAssignedRoute("");
    setError("");
  };

  const handleCreateUser = async () => {
    setError("");

    if (!newName.trim()) {
      setError("Please enter the user's name.");
      return;
    }

    if (!newEmail.trim()) {
      setError("Please enter the user's email.");
      return;
    }

    if (!newPassword) {
      setError("Please enter a password.");
      return;
    }

    if (newRole === "student" && !newAssignedRoute) {
      setError("Please assign a route to the student.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: newName.trim(),
            email: newEmail.trim(),
            password: newPassword,
            role: newRole,
            assignedRoute:
              newRole === "student"
                ? newAssignedRoute
                : null,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        await fetchUsers();

        resetForm();
        setShowAddUser(false);
      } else {
        setError(
          data.message || "Failed to create user."
        );
      }
    } catch (error) {
      console.error("Failed to create user:", error);
      setError("Unable to connect to server.");
    }
  };

  const openEditUser = (user) => {
    setEditingUser(user);
    setEditName(user.name || "");
    setEditEmail(user.email || "");
    setEditPassword("");
    setEditRole(user.role || "student");

    setEditAssignedRoute(
      user.assignedRoute?._id ||
        user.assignedRoute ||
        ""
    );

    setEditError("");
  };

  const closeEditUser = () => {
    if (isUpdating) {
      return;
    }

    setEditingUser(null);
    setEditName("");
    setEditEmail("");
    setEditPassword("");
    setEditRole("student");
    setEditAssignedRoute("");
    setEditError("");
  };

  const handleUpdateUser = async () => {
    setEditError("");

    if (!editName.trim()) {
      setEditError("Please enter the user's name.");
      return;
    }

    if (!editEmail.trim()) {
      setEditError("Please enter the user's email.");
      return;
    }

    if (!editingUser?._id) {
      setEditError("Invalid user selected.");
      return;
    }

    if (editRole === "student" && !editAssignedRoute) {
      setEditError("Please assign a route to the student.");
      return;
    }

    setIsUpdating(true);

    try {
      const body = {
        name: editName.trim(),
        email: editEmail.trim(),
        role: editRole,
        assignedRoute:
          editRole === "student"
            ? editAssignedRoute
            : null,
      };

      if (editPassword.trim()) {
        body.password = editPassword;
      }

      const response = await fetch(
        `http://localhost:5000/api/users/${editingUser._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      );

      const data = await response.json();

      if (data.success) {
        await fetchUsers();
        closeEditUser();
      } else {
        setEditError(
          data.message || "Failed to update user."
        );
      }
    } catch (error) {
      console.error("Failed to update user:", error);
      setEditError("Unable to connect to server.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    setDeleteError("");
    setIsDeleting(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/users/${userId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        setUsers((currentUsers) =>
          currentUsers.filter(
            (user) => user._id !== userId
          )
        );

        setDeletingUser(null);
        setDeleteError("");
      } else {
        setDeleteError(
          data.message || "Failed to delete user."
        );
      }
    } catch (error) {
      console.error("Failed to delete user:", error);

      setDeleteError("Unable to connect to server.");
    } finally {
      setIsDeleting(false);
    }
  };

  const getAssignedRouteLabel = (user) => {
    if (user.role !== "student") {
      return "—";
    }

    if (!user.assignedRoute) {
      return "Not Assigned";
    }

    if (typeof user.assignedRoute === "object") {
      return (
        user.assignedRoute.routeNumber ||
        user.assignedRoute.routeName ||
        "Assigned"
      );
    }

    const route = routes.find(
      (item) => item._id === user.assignedRoute
    );

    return route
      ? route.routeNumber || route.routeName
      : "Assigned";
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            User Management
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage students, drivers and administrators.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetForm();
            setShowAddUser(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </div>

      <div className="p-6">
        {/* Filters */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {["all", "student", "driver", "admin"].map(
            (role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  roleFilter === role
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {role === "all"
                  ? "All Users"
                  : role.charAt(0).toUpperCase() +
                    role.slice(1)}
              </button>
            )
          )}
        </div>

        {/* Add User */}
        {showAddUser && (
          <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Add New User
                </h3>

                <p className="text-sm text-slate-500">
                  Create a new CampusRide account.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAddUser(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-slate-500 hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <input
                type="text"
                value={newName}
                onChange={(e) =>
                  setNewName(e.target.value)
                }
                placeholder="Full name"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
              />

              <input
                type="email"
                value={newEmail}
                onChange={(e) =>
                  setNewEmail(e.target.value)
                }
                placeholder="Email address"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
              />

              <input
                type="password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                placeholder="Password"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
              />

              <select
                value={newRole}
                onChange={(e) => {
                  const role = e.target.value;

                  setNewRole(role);

                  if (role !== "student") {
                    setNewAssignedRoute("");
                  }
                }}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
              >
                <option value="student">
                  Student
                </option>

                <option value="driver">
                  Driver
                </option>

                <option value="admin">
                  Admin
                </option>
              </select>

              {newRole === "student" && (
                <select
                  value={newAssignedRoute}
                  onChange={(e) =>
                    setNewAssignedRoute(e.target.value)
                  }
                  disabled={routesLoading}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 disabled:bg-slate-100"
                >
                  <option value="">
                    {routesLoading
                      ? "Loading routes..."
                      : "Select assigned route"}
                  </option>

                  {routes.map((route) => (
                    <option
                      key={route._id}
                      value={route._id}
                    >
                      {route.routeNumber} -{" "}
                      {route.routeName}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {error && (
              <p className="mt-3 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleCreateUser}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Create User
              </button>
            </div>
          </div>
        )}

        {/* Users */}
        {loading ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="py-10 text-center">
            <Users className="mx-auto h-10 w-10 text-slate-300" />

            <p className="mt-3 font-medium text-slate-600">
              No users found
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    User
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Email
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Role
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Assigned Route
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>

                        <span className="font-semibold text-slate-800">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {user.email}
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-600">
                        <CircleCheck className="h-3.5 w-3.5" />
                        {user.role}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      {user.role === "student" ? (
                        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          {getAssignedRouteLabel(user)}
                        </span>
                      ) : (
                        <span className="text-sm text-slate-400">
                          —
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openEditUser(user)
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteError("");
                            setDeletingUser(user);
                          }}
                          className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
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

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Edit User
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Update user account details.
                </p>
              </div>

              <button
                type="button"
                disabled={isUpdating}
                onClick={closeEditUser}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Name
                </label>

                <input
                  type="text"
                  value={editName}
                  onChange={(e) =>
                    setEditName(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Email
                </label>

                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) =>
                    setEditEmail(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  New Password
                </label>

                <input
                  type="password"
                  value={editPassword}
                  onChange={(e) =>
                    setEditPassword(e.target.value)
                  }
                  placeholder="Leave blank to keep current password"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Role
                </label>

                <select
                  value={editRole}
                  onChange={(e) => {
                    const role = e.target.value;

                    setEditRole(role);

                    if (role !== "student") {
                      setEditAssignedRoute("");
                    }
                  }}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="student">
                    Student
                  </option>

                  <option value="driver">
                    Driver
                  </option>

                  <option value="admin">
                    Admin
                  </option>
                </select>
              </div>

              {editRole === "student" && (
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-600">
                    Assigned Route
                  </label>

                  <select
                    value={editAssignedRoute}
                    onChange={(e) =>
                      setEditAssignedRoute(
                        e.target.value
                      )
                    }
                    disabled={routesLoading}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 disabled:bg-slate-100"
                  >
                    <option value="">
                      {routesLoading
                        ? "Loading routes..."
                        : "Select assigned route"}
                    </option>

                    {routes.map((route) => (
                      <option
                        key={route._id}
                        value={route._id}
                      >
                        {route.routeNumber} -{" "}
                        {route.routeName}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {editError && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {editError}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isUpdating}
                onClick={closeEditUser}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isUpdating}
                onClick={handleUpdateUser}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isUpdating
                  ? "Saving..."
                  : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50">
                <Trash2 className="h-5 w-5 text-red-600" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Delete User
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-slate-700">
                    {deletingUser.name}
                  </span>
                  ? This action cannot be undone.
                </p>

                {deleteError && (
                  <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {deleteError}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => {
                  setDeletingUser(null);
                  setDeleteError("");
                }}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={() =>
                  handleDeleteUser(
                    deletingUser._id
                  )
                }
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting
                  ? "Deleting..."
                  : "Delete User"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;