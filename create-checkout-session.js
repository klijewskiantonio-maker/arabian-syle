import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { items, currency = 'EUR' } = req.body;

  try {
    const isPLN = (currency || '').toUpperCase() === 'PLN';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      ...(isPLN ? { payment_method_types: ['blik', 'card'] } : { automatic_payment_methods: { enabled: true } }),
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
      line_items: items.map(i => ({
        price_data: {
          currency: (currency || i.currency || 'EUR').toLowerCase(),
          product_data: { name: i.name },
          unit_amount: Math.round((i.price || 0) * 100)
        },
        quantity: i.quantity || 1
      })),
      success_url: `${req.headers.origin}/pl/sklep?success=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/pl/sklep?canceled=1`
    });
    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'stripe error' });
  }
}
