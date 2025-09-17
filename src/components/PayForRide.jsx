"use client";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

function CheckoutInner({ clientSecret }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  async function onPay() {
    if (!stripe || !elements) return;
    setLoading(true);
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/payments/complete`,
      },
      redirect: "if_required",
    });
    if (error) alert(error.message);
    setLoading(false);
  }

  return (
    <div className="space-y-4">
      <PaymentElement />
      <button
        onClick={onPay}
        disabled={!stripe || loading}
        className="px-4 py-2 rounded bg-black text-white"
      >
        {loading ? "Processing..." : "Pay now"}
      </button>
    </div>
  );
}

export default function PayForRide({ clientSecret }) {
  return (
    <Elements options={{ clientSecret }} stripe={stripePromise}>
      <CheckoutInner clientSecret={clientSecret} />
    </Elements>
  );
}
