"use client";
import { useEffect, useState } from "react";

export default function RideHistory() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    fetch("/api/rides/history")
      .then(res => res.json())
      .then(data => setRides(data));
  }, []);

  async function cancelRide(rideId) {
    const res = await fetch("/api/rides/cancel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rideId }),
    });
    if (res.ok) {
      alert("Ride canceled successfully");
      // refresh list
      setRides(rides.map(r => r.id === rideId ? { ...r, status: "canceled" } : r));
    } else {
      const err = await res.text();
      alert("Failed to cancel ride: " + err);
    }
  }

  return (
    <div className="container mt-6">
      <h1 className="text-2xl font-bold mb-4">Your Ride History</h1>
      {rides.map(ride => (
        <div key={ride.id} className="p-4 border rounded mb-4">
          <p><strong>From:</strong> {ride.origin}</p>
          <p><strong>To:</strong> {ride.destination}</p>
          <p><strong>Status:</strong> {ride.status}</p>
          {["requested", "accepted"].includes(ride.status) && (
            <button
              onClick={() => cancelRide(ride.id)}
              className="mt-2 bg-red-600 text-white px-4 py-2 rounded"
            >
              Cancel Ride
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
