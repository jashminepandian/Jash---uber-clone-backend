"use client";

import { Suspense } from "react";
import PaymentCompleteContent from "../payments/complete/PaymentCompleteContent";


export default function PaymentCompletePage() {
  return (
    <Suspense fallback={<p>Loading payment result...</p>}>
      <PaymentCompleteContent />
    </Suspense>
  );
}
