"use client";
import { useEffect, useState } from "react";
import { useUser, SignedIn, SignedOut, SignOutButton } from "@clerk/nextjs";
import { api } from "@/lib/api";

export default function ProfilePage() {
  const { user } = useUser();
  const clerkId = user?.id;

  const [form, setForm] = useState({ name: "", phone: "", profile_pic: "" });
  const [loading, setLoading] = useState(false);

  // Load profile from backend
  useEffect(() => {
    async function load() {
      if (!clerkId) return;
      try {
        const data = await api(`/api/users/${clerkId}`);
        if (data) setForm(data);
      } catch (err) {
        console.error("Failed to load profile", err.message);
      }
    }
    load();
  }, [clerkId]);

  async function saveProfile() {
    if (!clerkId) return;
    setLoading(true);
    try {
      await api("/api/users", {
        method: "POST",
        body: JSON.stringify({ clerkId, ...form }),
      });
      alert("✅ Profile saved!");
    } catch (err) {
      alert("❌ Error saving profile: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SignedIn>
        <div className="min-h-screen p-6 max-w-xl mx-auto space-y-6">
          <header className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">👤 Profile</h1>
            <SignOutButton>
              <button className="px-4 py-2 bg-red-500 text-white rounded">
                Sign Out
              </button>
            </SignOutButton>
          </header>

          {/* Profile Form */}
          <div className="bg-white shadow rounded p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                value={form.name || ""}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border rounded p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Phone</label>
              <input
                value={form.phone || ""}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full border rounded p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Profile Picture URL</label>
              <input
                value={form.profile_pic || ""}
                onChange={(e) =>
                  setForm({ ...form, profile_pic: e.target.value })
                }
                className="w-full border rounded p-2"
              />
              {form.profile_pic && (
                <img
                  src={form.profile_pic}
                  alt="Preview"
                  className="w-24 h-24 rounded-full mt-2"
                />
              )}
            </div>

            <button
              onClick={saveProfile}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded w-full"
            >
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </div>
      </SignedIn>

      <SignedOut>
        <div className="grid place-items-center h-screen">
          <a href="/sign-in" className="px-6 py-3 bg-black text-white rounded">
            Please sign in first
          </a>
        </div>
      </SignedOut>
    </>
  );
}
