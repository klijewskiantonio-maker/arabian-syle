// client
"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { getCurrency, getRatesSync, convertEUR } from "../utils/currency";

let stripePromise;
export default function PaymentRequestButton({ items }) {
  const [ready, setReady] = useState(false);
  const containerRef = useRef(null);

  const currency = typeof window !== "undefined" ? getCurrency() : "EUR";
  const rates = typeof window !== "undefined" ? getRatesSync() : { EUR: 1 };
  const total = useMemo(() => items.reduce((s, i) => s + convertEUR(i.price, currency, rates) * (i.quantity || 1), 0), [items, currency]);

  useEffect(() => {
    (async () => {
      if (!stripePromise) stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
      const stripe = await stripePromise;
      if (!stripe) return;

      const pr = stripe.paymentRequest({
        country: "PL",
        currency: currency.toLowerCase(),
        total: { label: "Arabian Luxe", amount: Math.round(total * 100) },
        requestPayerName: true,
        requestPayerEmail: true,
      });

      const result = await pr.canMakePayment();
      if (!result) return; // won't render

      const elements = stripe.elements();
      const prButton = elements.create("paymentRequestButton", { paymentRequest: pr });
      prButton.mount(containerRef.current);
      setReady(true);

      pr.on("paymentmethod", async (e) => {
        try {
          const resp = await fetch("/api/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: total, currency }),
          });
          const { clientSecret } = await resp.json();
          const { error } = await stripe.confirmCardPayment(clientSecret, { payment_method: e.paymentMethod.id }, { handleActions: false });
          if (error) {
            e.complete("fail");
          } else {
            e.complete("success");
            const { error: err2 } = await stripe.confirmCardPayment(clientSecret);
            if (!err2) window.location.href = "/pl/sklep?success=1";
          }
        } catch (err) {
          console.error(err);
          e.complete("fail");
        }
      });
    })();
  }, [total, currency]);

  if (!ready) return null;
  return <div ref={containerRef} className="mt-4" />;
}
