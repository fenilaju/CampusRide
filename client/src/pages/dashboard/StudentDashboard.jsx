import { Bus, MapPinned, Clock3, Bell } from "lucide-react";
import LiveMap from "../../components/map/LiveMap";

function StudentDashboard() {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <div className="bg-blue-600 text-white px-8 py-5 flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Student Dashboard
          </h1>

          <p className="text-blue-100">
            Welcome back 👋
          </p>
        </div>

        <Bell />
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <Bus className="text-blue-600 mb-4" size={32} />
          <h2 className="text-xl font-bold">Assigned Bus</h2>
          <p className="text-slate-600 mt-2">
            Bus No: MCE-01
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <Clock3 className="text-green-600 mb-4" size={32} />
          <h2 className="text-xl font-bold">Estimated Arrival</h2>
          <p className="text-slate-600 mt-2">
            8 Minutes
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <MapPinned className="text-red-500 mb-4" size={32} />
          <h2 className="text-xl font-bold">Current Status</h2>
          <p className="text-slate-600 mt-2">
            Bus is approaching your stop.
          </p>
        </div>
       <div className="max-w-6xl mx-auto p-8">
  <h2 className="text-2xl font-bold mb-5">
    Live Bus Location
  </h2>

  <LiveMap />

</div>

      </div>

    </div>
  );
}

export default StudentDashboard;