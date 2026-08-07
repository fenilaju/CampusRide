function BusInfoCard() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">
        Today's Bus
      </h2>

      <div className="space-y-3">

        <p>
          🚌 <strong>Bus :</strong> MCE-01
        </p>

        <p>
          📍 <strong>Current Stop :</strong> Town Junction
        </p>

        <p>
          ➡ <strong>Next Stop :</strong> Railway Station
        </p>

        <p>
          ⏱ <strong>ETA :</strong> 6 Minutes
        </p>

        <p className="text-green-600 font-semibold">
          🟢 On Time
        </p>

      </div>

    </div>
  );
}

export default BusInfoCard;