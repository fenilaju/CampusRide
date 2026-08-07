import { Bell, UserCircle } from "lucide-react";

function TopBar() {
  return (
    <div className="bg-white shadow-sm rounded-2xl p-5 flex justify-between items-center mb-8">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome, Fenil 👋
        </h1>

        <p className="text-slate-500">
          Track your college bus in real time.
        </p>
      </div>

      <div className="flex items-center gap-5">

        <Bell className="text-slate-600 cursor-pointer" size={24} />

        <UserCircle
          size={42}
          className="text-blue-600 cursor-pointer"
        />

      </div>

    </div>
  );
}

export default TopBar;