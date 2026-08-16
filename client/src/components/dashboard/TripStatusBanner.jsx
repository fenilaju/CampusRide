function TripStatusBanner({ status }) {
  let bg = "bg-green-100";
  let text = "text-green-700";
  let message = "🟢 Bus is running on time.";

  if (status === "Delayed") {
    bg = "bg-yellow-100";
    text = "text-yellow-700";
    message = "🟡 Bus is delayed.";
  }

  if (status === "Cancelled") {
    bg = "bg-red-100";
    text = "text-red-700";
    message = "🔴 Trip has been cancelled.";
  }

  return (
    <div className={`${bg} ${text} rounded-xl p-4 mb-6 font-medium`}>
      {message}
    </div>
  );
}

export default TripStatusBanner;