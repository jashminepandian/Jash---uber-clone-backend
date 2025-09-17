"use client";
import { useEffect, useState } from "react";
import { useUser, SignOutButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { api } from "@/lib/api";
import DriverRating from "@/components/DriverRating";

export default function DriverDashboard() {
  const { user } = useUser();
  const [dbUser, setDbUser] = useState(null);
  const driverId = dbUser?.id;

  const [rides, setRides] = useState([]);
  const [myRides, setMyRides] = useState([]);
  const [loading, setLoading] = useState(false);

  // Sync Clerk → Supabase
  useEffect(() => {
    if (user) {
      api("/api/users/sync", {
        method: "POST",
        body: JSON.stringify({
          clerkId: user.id,
          name: user.fullName,
          phone: user.primaryPhoneNumber?.phoneNumber || "",
          profile_pic: user.imageUrl,
        }),
      }).then((dbUser) => setDbUser(dbUser));
    }
  }, [user]);

  async function loadRides() {
    try {
      const data = await api("/api/rides/available");
      setRides(data || []);
    } catch (err) {
      console.error("❌ Failed to load rides:", err);
    }
  }

  async function loadMyRides() {
    if (!driverId) return;
    try {
      const data = await api(`/api/rides?mode=driver&userId=${driverId}`);
      setMyRides(data || []);
    } catch (err) {
      console.error("❌ Failed to load my rides:", err);
    }
  }

  async function acceptRide(rideId) {
    setLoading(true);
    try {
      await api(`/api/rides/${rideId}/accept`, {
        method: "PATCH",
        body: JSON.stringify({ driverId }),
      });
      await loadRides();
      await loadMyRides();
    } catch (err) {
      alert("Could not accept ride");
    } finally {
      setLoading(false);
    }
  }

  async function updateRideStatus(rideId, status) {
    setLoading(true);
    try {
      await api(`/api/rides/${rideId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await loadRides();
      await loadMyRides();
    } catch (err) {
      alert("Could not update ride status");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRides();
    loadMyRides();
    const t1 = setInterval(loadRides, 5000);
    const t2 = setInterval(loadMyRides, 10000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [driverId]);

  return (
    <>
      <SignedIn>
        <div className="min-h-screen bg-gray-100 p-6">
          <header className="flex items-center justify-between bg-green-600 text-white p-4 rounded-lg shadow">
            <h1 className="text-xl font-bold">🚘 Driver Dashboard</h1>
            <SignOutButton>
              <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded shadow">
                Sign Out
              </button>
            </SignOutButton>
          </header>

          {/* Available rides */}
          <div className="mt-6 bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-3">Available Rides</h2>
            {rides.length ? (
              rides.map((r) => (
                <div key={r.id} className="border rounded p-3 mb-3">
                  <p>
                    <b>{r.pickup}</b> → <b>{r.dropoff}</b>
                  </p>
                  <p className="text-sm text-gray-500">Status: {r.status}</p>

                  {!r.driver_id && (
                    <button
                      disabled={loading}
                      onClick={() => acceptRide(r.id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded mt-2 disabled:opacity-50"
                    >
                      Accept Ride
                    </button>
                  )}

                  {r.driver_id === driverId && (
                    <div className="mt-2 space-x-2">
                      <button
                        onClick={() => updateRideStatus(r.id, "in_progress")}
                        className="px-3 py-1 bg-yellow-500 text-white rounded"
                      >
                        Start Ride
                      </button>
                      <button
                        onClick={() => updateRideStatus(r.id, "completed")}
                        className="px-3 py-1 bg-green-600 text-white rounded"
                      >
                        Complete Ride
                      </button>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No rides available.</p>
            )}
          </div>

          {/* Ride history */}
          <div className="mt-6 bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-3">My Ride History</h2>
            {myRides.length ? (
              myRides.map((r) => (
                <div key={r.id} className="border rounded p-3 mb-3">
                  <p>
                    <b>{r.pickup}</b> → <b>{r.dropoff}</b>
                  </p>
                  <p className="text-sm text-gray-500">
                    Status: {r.status} | Fare: ₹{r.price}
                  </p>
                </div>
              ))
            ) : (
              <p>No rides completed yet.</p>
            )}
          </div>

          {/* Driver rating */}
          {driverId && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2">Your Rating</h2>
              <DriverRating driverId={driverId} />
            </div>
          )}
        </div>
      </SignedIn>

      <SignedOut>
        <div className="grid place-items-center h-screen">
          <a href="/sign-in" className="px-6 py-3 rounded-lg bg-black text-white">
            Please sign in first
          </a>
        </div>
      </SignedOut>
    </>
  );
}
