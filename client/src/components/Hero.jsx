import { ArrowRight, MapPin, ShieldCheck, Clock3 } from "lucide-react";

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
              🚍 Smart Campus Transportation
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mt-6">
              Track Your
              <br />
              College Bus
              <span className="text-yellow-300"> Live</span>
            </h1>

            <p className="mt-6 text-lg text-blue-100 leading-8">
              CampusRide helps students track buses in real-time,
              check arrival time, and travel safely with a modern
              smart transportation system.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">

              <button className="bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition">
                Get Started
                <ArrowRight size={18} />
              </button>

              <button className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-blue-700 transition">
                Learn More
              </button>

            </div>

          </div>

          {/* Right Side */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">

            <h2 className="text-2xl font-bold text-slate-800 mb-8">
              Why CampusRide?
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <MapPin className="text-blue-600" />
                <div>
                  <h3 className="font-semibold text-slate-800">
                    Live GPS Tracking
                  </h3>
                  <p className="text-slate-500 text-sm">
                    View the exact bus location instantly.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock3 className="text-green-600" />
                <div>
                  <h3 className="font-semibold text-slate-800">
                    Accurate ETA
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Know when your bus will arrive.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <ShieldCheck className="text-purple-600" />
                <div>
                  <h3 className="font-semibold text-slate-800">
                    Safe Journey
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Travel with confidence and security.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;