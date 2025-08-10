export const SupportedCurrencies = ["EUR","USD","SAR","PLN"];

function defaultRates() { return { EUR: 1, USD: 1.09, SAR: 4.10, PLN: 4.25 }; }

export async function loadRates() {
  try {
    const cached = JSON.parse(localStorage.getItem("fx_rates") || "null");
    const ts = +(localStorage.getItem("fx_ts") || 0);
    if (cached && Date.now() - ts < 1000*60*60*12) return cached;
    const res = await fetch("/api/rates", { cache: "no-store" });
    const json = await res.json();
    const rates = { EUR: 1, ...json.rates };
    localStorage.setItem("fx_rates", JSON.stringify(rates));
    localStorage.setItem("fx_ts", String(Date.now()));
    return rates;
  } catch { return defaultRates(); }
}

export function getRatesSync() { try { return JSON.parse(localStorage.getItem("fx_rates") || "null") || defaultRates(); } catch { return defaultRates(); } }
export function getCurrency() { if (typeof window === "undefined") return "EUR"; return localStorage.getItem("currency") || "EUR"; }
export function setCurrency(curr) { if (typeof window === "undefined") return; localStorage.setItem("currency", curr); }
export function convertEUR(amountEUR, to = "EUR", rates) { const r = (rates && rates[to]) || 1; return Math.round((amountEUR * r + Number.EPSILON) * 100) / 100; }
export function format(amount, currency) { try { return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount); } catch { return `${amount} ${currency}`; } }
