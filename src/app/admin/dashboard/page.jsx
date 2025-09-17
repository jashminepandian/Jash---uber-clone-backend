"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [rides, setRides] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Load all data
  async function loadData() {
    try {
      const [u, r, s] = await Promise.all([
        api("/api/admin/users", {}, true),   // admin = true
        api("/api/admin/rides", {}, true),
        api("/api/admin/support", {}, true),
      ]);
      setUsers(u);
      setRides(r);
      setTickets(s);
    } catch (err) {
      console.error("Failed to load admin data:", err.message);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Delete user
  async function deleteUser(userId) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await api(`/api/admin/users/${userId}`, { method: "DELETE" }, true);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  }

  // ✅ Cancel ride
  async function cancelRide(rideId) {
    if (!confirm("Cancel this ride?")) return;
    try {
      await api(`/api/admin/rides/${rideId}/cancel`, { method: "PATCH" }, true);
      setRides((prev) =>
        prev.map((r) => (r.id === rideId ? { ...r, status: "cancelled" } : r))
      );
    } catch (err) {
      alert("Cancel failed: " + err.message);
    }
  }

  // ✅ Close ticket
  async function closeTicket(ticketId) {
    if (!confirm("Mark this ticket as resolved?")) return;
    try {
      await api(`/api/admin/support/${ticketId}/close`, { method: "PATCH" }, true);
      setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    } catch (err) {
      alert("Close failed: " + err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <div className="p-6">Loading admin data...</div>;

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">🛠 Admin Dashboard</h1>

      {/* Users Section */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Users</h2>
        <div className="bg-white p-4 rounded shadow">
          {users.length ? (
            <ul>
              {users.map((u) => (
                <li
                  key={u.id}
                  className="border-b py-2 flex justify-between items-center"
                >
                  <span>
                    {u.name || "Unnamed"} ({u.clerk_id})
                  </span>
                  <button
                    onClick={() => deleteUser(u.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No users found.</p>
          )}
        </div>
      </section>

      {/* Rides Section */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Rides</h2>
        <div className="bg-white p-4 rounded shadow">
          {rides.length ? (
            <ul>
              {rides.map((r) => (
                <li
                  key={r.id}
                  className="border-b py-2 flex justify-between items-center"
                >
                  <span>
                    #{r.id.slice(0, 6)} — {r.pickup} → {r.dropoff} —{" "}
                    <b>{r.status}</b>
                  </span>
                  {r.status !== "cancelled" && (
                    <button
                      onClick={() => cancelRide(r.id)}
                      className="px-3 py-1 bg-yellow-600 text-white rounded text-sm"
                    >
                      Cancel
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>No rides found.</p>
          )}
        </div>
      </section>

      {/* Support Tickets Section */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Support Tickets</h2>
        <div className="bg-white p-4 rounded shadow">
          {tickets.length ? (
            <ul>
              {tickets.map((t) => (
                <li
                  key={t.id}
                  className="border-b py-2 flex justify-between items-center"
                >
                  <span>
                    <b>{t.category}</b>: {t.message}
                  </span>
                  <button
                    onClick={() => closeTicket(t.id)}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                  >
                    Mark Resolved
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No support tickets.</p>
          )}
        </div>
      </section>
    </div>
  );
}
