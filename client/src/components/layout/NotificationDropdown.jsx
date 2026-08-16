import { useState } from "react";

function NotificationDropdown() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Bus has reached College Gate",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      title: "Route updated successfully",
      time: "20 min ago",
      unread: true,
    },
    {
      id: 3,
      title: "Driver started today's trip",
      time: "1 hour ago",
      unread: false,
    },
  ]);

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const markAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((item) => ({
        ...item,
        unread: false,
      }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((item) =>
        item.id === id
          ? { ...item, unread: false }
          : item
      )
    );
  };

  return (
    <div className="absolute right-0 top-14 z-50 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-800">
            Notifications
          </h3>

          {unreadCount > 0 && (
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-600">
              {unreadCount}
            </span>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            className="text-sm text-indigo-600 hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Notifications */}
      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-sm text-slate-500">
              No notifications
            </p>
          </div>
        ) : (
          notifications.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => markAsRead(item.id)}
              className={`block w-full border-b p-4 text-left transition last:border-b-0 hover:bg-slate-50 ${
                item.unread ? "bg-indigo-50/40" : "bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p
                  className={`text-sm ${
                    item.unread
                      ? "font-semibold text-slate-800"
                      : "font-medium text-slate-600"
                  }`}
                >
                  {item.title}
                </p>

                {item.unread && (
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-600" />
                )}
              </div>

              <p className="mt-1 text-xs text-slate-500">
                {item.time}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export default NotificationDropdown;