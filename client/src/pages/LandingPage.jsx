function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5">
        <h1 className="text-3xl font-bold">🚌 CampusRide</h1>

        <button className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-28 px-6">

        <h2 className="text-5xl font-bold leading-tight">
          Smart College Bus <br /> Tracking System
        </h2>

        <p className="mt-6 text-xl max-w-2xl text-blue-100">
          Track your college bus in real-time, know the estimated arrival time,
          and travel smarter with CampusRide.
        </p>

        <button className="mt-10 bg-white text-blue-700 px-8 py-3 rounded-xl text-lg font-bold hover:scale-105 transition">
          Get Started
        </button>

      </div>

    </div>
  );
}

export default LandingPage;