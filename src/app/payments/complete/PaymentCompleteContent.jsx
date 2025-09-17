"use client";

import { useSearchParams } from "next/navigation";

export default function PaymentCompleteContent() {
  const params = useSearchParams();
  const status = params.get("status");
  const rideId = params.get("rideId");

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold">Payment {status}</h1>
        {rideId && <p className="mt-2">Ride ID: {rideId}</p>}
      </div>
    </div>
  );
}
