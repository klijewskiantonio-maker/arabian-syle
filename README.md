# Arabian Luxe — ULTRA (Everything merged)

Zawiera:
- i18n: /pl /en /ar /de /es + hreflang
- Tailwind + Framer Motion
- User.com widget + trackPurchase
- Stripe:
  - Checkout (Apple/Google Pay przez automatic methods)
  - **BLIK** automatycznie przy PLN
  - Payment Request Button (Elements) w koszyku (Apple/Google Pay)
- Produkty z opisami PL/EN/DE/ES/AR
- Waluty: EUR/USD/SAR/PLN + live FX (/api/rates), cache 12h (serwer/klient)
- SEO: sitemap.js + robots.txt
- E‑maile: potwierdzenie, wysyłka, faktura, porzucony koszyk (PL/EN/DE/ES/AR)
- Webhook Stripe z weryfikacją sygnatury (raw body)

## ENV (Vercel)
NEXT_PUBLIC_USERCOM_APP_ID=...
NEXT_PUBLIC_USERCOM_API_KEY=...
USERCOM_REST_API_KEY=...
STRIPE_SECRET_KEY=...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=...
STRIPE_WEBHOOK_SECRET=...
NEXT_PUBLIC_SITE_URL=https://twojadomena.com
SENDGRID_API_KEY=...
SENDGRID_FROM_EMAIL=no-reply@twojadomena.com
FIXER_API_KEY=... (opcjonalnie)

## Start
npm install
npm run dev

## Notatki
- PRB renderuje się tylko na urządzeniach/przeglądarkach z obsługą Apple/Google Pay.
- BLIK wymaga waluty PLN i włączonej metody w Stripe.
- W webhooku dodaj własną logikę „fulfillment” (status zamówienia, wysyłka, faktura).
