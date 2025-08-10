let cache = { data: null, ts: 0 };
const TWELVE_HOURS = 1000 * 60 * 60 * 12;

export default async function handler(req, res) {
  const now = Date.now();
  if (cache.data && now - cache.ts < TWELVE_HOURS) return res.status(200).json(cache.data);
  const fixerKey = process.env.FIXER_API_KEY;
  let data = null;
  try {
    if (fixerKey) {
      const resp = await fetch(`https://api.apilayer.com/fixer/latest?base=EUR&symbols=USD,SAR,PLN`, { headers: { apikey: fixerKey } });
      if (!resp.ok) throw new Error('Fixer error');
      const json = await resp.json();
      data = { base: 'EUR', rates: json.rates };
    } else {
      const resp = await fetch('https://api.exchangerate.host/latest?base=EUR&symbols=USD,SAR,PLN');
      const json = await resp.json();
      data = { base: 'EUR', rates: json.rates };
    }
  } catch (e) {
    console.error('FX fetch failed:', e);
    data = { base: 'EUR', rates: { USD: 1.09, SAR: 4.10, PLN: 4.25 } };
  }
  cache = { data, ts: now };
  return res.status(200).json(data);
}
