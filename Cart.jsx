"use client";
import { useState, useMemo, useEffect } from "react";
import { trackPurchase } from "../../../utils/usercom";
import { getCurrency, getRatesSync, convertEUR, format } from "../../../utils/currency";
import PaymentRequestButton from "../../../components/PaymentRequestButton";

export default function Cart({ t }) {
  const [items, setItems] = useState([
    { name: "Al Sultan — Oud Royale", price: 1200, currency: "EUR", quantity: 1 },
  ]);
  const [email, setEmail] = useState("");
  const [curr, setCurr] = useState("EUR");

  useEffect(() => { setCurr(getCurrency()); }, []);

  const rates = typeof window !== "undefined" ? getRatesSync() : { EUR: 1 };
  const total = useMemo(() => items.reduce((s, i) => s + convertEUR(i.price, curr, rates) * (i.quantity || 1), 0), [items, curr]);

  async function checkout() {
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, currency: curr }),
      });
      const data = await res.json();
      if (data.url) {
        trackPurchase(email, total, items.map(i => i.name).join(", "));
        window.location.href = data.url;
      }
    } catch (e) {
      alert("Payment error.");
    }
  }

  const isPLN = (curr || "").toUpperCase() === "PLN";

  return (
    <div className="container py-16">
      <h2 className="text-3xl font-serif mb-6">{t["shop.cart"]}</h2>
      <div className="bg-gray-900/70 p-6 rounded-lg border border-gray-800">
        <ul>
          {items.map((i, idx) => (
            <li key={idx} className="flex justify-between border-b border-gray-800 py-3">
              <span>{i.name} × {i.quantity || 1}</span>
              <span>{format(convertEUR(i.price, curr, rates), curr)}</span>
            </li>
          ))}
        </ul>
        <input
          type="email"
          placeholder={t["shop.email"]}
          className="mt-4 w-full p-3 rounded bg-gray-800"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <div className="mt-4 flex items-center justify-between">
          <strong>SUMA: {format(total, curr)}</strong>
          <button onClick={checkout} className="bg-gold text-black px-6 py-3 rounded">
            {t["shop.checkout"]}
          </button>
        </div>

        <PaymentRequestButton items={items} />

        {isPLN && (
          <div className="mt-4 text-sm text-green-300">
            ✓ Dostępny <strong>BLIK</strong> przy płatności (Stripe Checkout)
          </div>
        )}
        {!isPLN && (
          <div className="mt-4 text-sm text-gray-300">
            Wskazówka: aby zapłacić <strong>BLIK</strong>, wybierz walutę <strong>PLN</strong> w prawym górnym rogu.
          </div>
        )}
      </div>
    </div>
  );
}
