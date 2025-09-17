"use client";
import { useEffect, useRef, useState } from "react";
import { useUser, SignOutButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { api, checkHealth } from "@/lib/api";
import { GoogleMap, LoadScript, Marker, Autocomplete } from "@react-google-maps/api";
import PayForRide from "@/components/PayForRide";

const mapContainerStyle = { width: "100%", height: "300px" };
const defaultCenter = { lat: 18.5204, lng: 73.8567 }; // Pune default

// ✅ keep static to avoid reload warnings
const libraries = ["places"];

export default function RiderDashboard() {
  const { user } = useUser();
  const [dbUser, setDbUser] = useState(null);
  const riderId = dbUser?.id; // ✅ Supabase UUID

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [rides, setRides] = useState([]);
  const [backendOnline, setBackendOnline] = useState(true);
  const [clientSecret, setClientSecret] = useState(null);
  const [promoCode, setPromoCode] = useState("");

  const pickupRef = useRef(null);
  const dropoffRef = useRef(null);

  // ✅ Sync Clerk user → Supabase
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

  async function createRide() {
    if (!pickup || !dropoff) return alert("Enter pickup and dropoff");
    if (!riderId) return alert("User not synced yet");

    try {
      const ride = await api("/api/rides", {
        method: "POST",
        body: JSON.stringify({
          riderId,
          pickup,
          dropoff,
          pickup_lat: pickupCoords?.lat,
          pickup_lng: pickupCoords?.lng,
          dropoff_lat: dropoffCoords?.lat,
          dropoff_lng: dropoffCoords?.lng,
        }),
      });

      // Create Stripe intent
      const payment = await api("/api/payments/create-intent", {
        method: "POST",
        body: JSON.stringify({ rideId: ride.id }),
      });

      setClientSecret(payment.clientSecret);
      setPickup("");
      setDropoff("");
      setPromoCode("");
      await refresh();
    } catch (err) {
      console.error("❌ Ride creation failed:", err.message);
      alert("Could not create ride. Please try again.");
    }
  }

  async function cancelRide(id) {
    await api(`/api/rides/${id}/cancel`, { method: "PATCH" });
    await refresh();
  }

  async function refresh() {
    if (!riderId) return;
    const data = await api(`/api/rides?mode=rider&userId=${riderId}`);
    setRides(data);
  }

  // Poll backend + rides
  useEffect(() => {
    async function pollHealth() {
      const ok = await checkHealth();
      setBackendOnline(ok);
    }
    pollHealth();
    const t1 = setInterval(pollHealth, 5000);
    const t2 = setInterval(refresh, 3000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [riderId]);

  return (
    <>
      <SignedIn>
        <div className="p-6 max-w-3xl mx-auto space-y-6">
          {/* Backend status */}
          <div className={`p-2 text-center rounded ${backendOnline ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {backendOnline ? "🟢 Backend Online" : "🔴 Backend Offline"}
          </div>

          {/* Header */}
          <header className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">🚖 Rider Dashboard</h1>
            <SignOutButton>
              <button className="px-4 py-2 bg-red-500 text-white rounded">Sign Out</button>
            </SignOutButton>
          </header>

          {/* Map + form */}
          <div className="bg-white rounded shadow p-4 space-y-3">
            <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY} libraries={libraries}>
              <Autocomplete
                onLoad={(ref) => (pickupRef.current = ref)}
                onPlaceChanged={() => {
                  const place = pickupRef.current.getPlace();
                  if (!place?.geometry) return;
                  setPickup(place.formatted_address);
                  setPickupCoords({ lat: place.geometry.location.lat(), lng: place.geometry.location.lng() });
                }}
              >
                <input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Pickup" className="w-full border rounded p-2 mb-2" />
              </Autocomplete>

              <Autocomplete
                onLoad={(ref) => (dropoffRef.current = ref)}
                onPlaceChanged={() => {
                  const place = dropoffRef.current.getPlace();
                  if (!place?.geometry) return;
                  setDropoff(place.formatted_address);
                  setDropoffCoords({ lat: place.geometry.location.lat(), lng: place.geometry.location.lng() });
                }}
              >
                <input value={dropoff} onChange={(e) => setDropoff(e.target.value)} placeholder="Dropoff" className="w-full border rounded p-2 mb-2" />
              </Autocomplete>

              <GoogleMap mapContainerStyle={mapContainerStyle} center={pickupCoords || defaultCenter} zoom={12}>
                {pickupCoords && <Marker position={pickupCoords} />}
                {dropoffCoords && <Marker position={dropoffCoords} />}
              </GoogleMap>
            </LoadScript>

            <button
              onClick={createRide}
              disabled={!backendOnline}
              className={`px-4 py-2 rounded w-full shadow text-white font-semibold ${backendOnline ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"}`}
            >
              Request Ride
            </button>
          </div>

          {/* Stripe Payment */}
          {clientSecret && (
            <div className="bg-white rounded shadow p-4">
              <h2 className="font-semibold mb-2">Complete Payment</h2>
              <PayForRide clientSecret={clientSecret} />
            </div>
          )}

          {/* Ride history */}
          <div className="bg-white rounded shadow p-4">
            <h2 className="font-semibold mb-2">Your Rides</h2>
            {rides.map((r) => (
              <div key={r.id} className="border rounded p-2 mb-2">
                <div className="font-medium flex justify-between items-center">
                  <span>
                    #{r.id} • {r.status.toUpperCase()} • 💰 {r.price || "—"} INR
                  </span>
                  {r.status === "requested" && (
                    <button onClick={() => cancelRide(r.id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">
                      Cancel
                    </button>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {r.pickup} → {r.dropoff}
                </div>
              </div>
            ))}
            {!rides.length && <p>No rides yet.</p>}
          </div>
        </div>
      </SignedIn>

      <SignedOut>
        <div className="grid place-items-center h-screen">
          <a href="/sign-in" className="px-6 py-3 rounded-lg bg-black text-white">Please sign in first</a>
        </div>
      </SignedOut>
    </>
  );
}
