import { useState, useRef, useEffect } from "react";
import { Bell, UserCircle, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import NotificationDropdown from "./NotificationDropdown";

function TopBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between">
      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome, {user?.name || "User"} 👋
        </h1>

        <p className="text-slate-500">
          Track your college bus in real time.
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <div ref={notificationRef} className="relative">
          <button
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            className="relative p-2 rounded-full hover:bg-slate-100 transition"
          >
            <Bell
              size={22}
              className="text-slate-700"
            />

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
              3
            </span>
          </button>

          {showNotifications && (
            <NotificationDropdown />
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition"
          >
            <UserCircle
              size={38}
              className="text-indigo-600"
            />

            <div className="text-left">
              <p className="font-semibold text-slate-800">
                {user?.name || "User"}
              </p>

              <p className="text-xs text-slate-500 capitalize">
                {user?.role || "Student"}
              </p>
            </div>

            <ChevronDown size={18} />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-3 w-60 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50">

              <div className="p-4 border-b">
                <p className="font-semibold">
                  {user?.name || "User"}
                </p>

                <p className="text-sm text-slate-500 capitalize">
                  {user?.role || "Student"}
                </p>
              </div>

              <button className="w-full text-left px-4 py-3 hover:bg-slate-100 transition">
                ⚙️ Settings
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition"
              >
                Logout
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default TopBar;