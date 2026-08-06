import { Bus, Menu } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Bus className="text-blue-600" size={32} />
          <h1 className="text-2xl font-bold text-slate-800">
            CampusRide
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-slate-700 font-medium">
  <Link to="/" className="hover:text-blue-600">Home</Link>
  <a href="#features" className="hover:text-blue-600">Features</a>
  <a href="#" className="hover:text-blue-600">About</a>
  <a href="#" className="hover:text-blue-600">Contact</a>
</div>

        {/* Buttons */}
  <div className="hidden md:flex gap-3">
  <Link
    to="/student-login"
    className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
  >
    Student Login
  </Link>

  <Link
    to="/driver-login"
    className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
  >
    Driver
  </Link>

  <Link
    to="/admin-login"
    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Admin
  </Link>
</div>

        {/* Mobile Icon */}
        <button className="md:hidden">
          <Menu size={28} />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;