function Features() {
  const features = [
    {
      title: "Live Bus Tracking",
      description: "Track your college bus in real-time using GPS.",
      icon: "📍",
    },
    {
      title: "Estimated Arrival",
      description: "Know exactly when your bus will reach your stop.",
      icon: "⏰",
    },
    {
      title: "Safe Journey",
      description: "Travel confidently with real-time location updates.",
      icon: "🛡️",
    },
  ];

  return (
   <section id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-800">
          Why CampusRide?
        </h2>

        <p className="text-center text-slate-600 mt-4">
          Everything you need for a smarter college commute.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
            >
              <div className="text-5xl">{feature.icon}</div>

              <h3 className="text-2xl font-semibold mt-6">
                {feature.title}
              </h3>

              <p className="text-slate-600 mt-3">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Features;