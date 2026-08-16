function BusInfoCard({ bus }) {
  return (
    <div className="h-fit rounded-2xl bg-white p-6 shadow-md">
      <h2 className="mb-5 text-2xl font-bold">
        Live Bus Details
      </h2>

      <div className="space-y-4 text-lg">
        <p>
          🚌 <strong>Bus :</strong>{" "}
          {bus?.busNumber || "N/A"}
        </p>

        <p>
          📍 <strong>Current Stop :</strong>{" "}
          {bus?.stop || "N/A"}
        </p>

        <p>
          ⏱ <strong>ETA :</strong>{" "}
          {bus?.eta || "N/A"}
        </p>

        <p>
          🟢 <strong>Status :</strong>{" "}
          {bus?.status || "N/A"}
        </p>
      </div>
    </div>
  );
}

export default BusInfoCard;