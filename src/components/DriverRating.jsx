"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function DriverRating({ driverId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    async function loadReviews() {
      const data = await api(`/api/drivers/${driverId}/reviews`);
      setReviews(data);
    }
    if (driverId) loadReviews();
  }, [driverId]);

  const avg =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : "N/A";

  return (
    <div className="p-3 border rounded">
      <p className="font-semibold">⭐ Average Rating: {avg}</p>
      <ul className="text-sm mt-2">
        {reviews.map((r) => (
          <li key={r.id}>
            {r.rating}★ - {r.comment || "No comment"}
          </li>
        ))}
      </ul>
    </div>
  );
}
