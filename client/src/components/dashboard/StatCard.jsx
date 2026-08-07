function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">

      <div className="mb-4">
        {icon}
      </div>

      <h3 className="font-semibold text-slate-700">
        {title}
      </h3>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>

    </div>
  );
}

export default StatCard;