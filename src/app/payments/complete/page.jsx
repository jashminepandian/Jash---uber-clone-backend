"use client";

import { Suspense } from "react";
import PaymentCompleteContent from "./PaymentCompleteContent";

export default function PaymentCompletePage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PaymentCompleteContent />
    </Suspense>
  );
}
