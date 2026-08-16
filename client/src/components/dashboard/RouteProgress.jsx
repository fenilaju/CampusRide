import { CheckCircle2, Circle, Bus } from "lucide-react";

function RouteProgress({ stops = [], currentStop }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-bold text-slate-800 mb-6">
        Route Progress
      </h2>

      <div className="space-y-5">
        {stops.map((stop, index) => {
          const currentIndex = stops.indexOf(currentStop);

          const completed = index < currentIndex;
          const active = stop === currentStop;

          return (
            <div
              key={stop}
              className="flex items-center gap-4"
            >
              <div>
                {completed ? (
                  <CheckCircle2
                    size={24}
                    className="text-green-500"
                  />
                ) : active ? (
                  <Bus
                    size={24}
                    className="text-blue-600"
                  />
                ) : (
                  <Circle
                    size={22}
                    className="text-slate-400"
                  />
                )}
              </div>

              <div>
                <p
                  className={`font-medium ${
                    active
                      ? "text-blue-600"
                      : completed
                      ? "text-slate-800"
                      : "text-slate-500"
                  }`}
                >
                  {stop}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RouteProgress;