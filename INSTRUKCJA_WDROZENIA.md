# Instrukcja wdrożenia — Arabian Luxe (ULTRA + Admin)

## 1) Repozytorium i Vercel
1. Utwórz repo GitHub i wrzuć kod z paczki `arabian_luxe_ULTRA` + ten add-on (admin).
2. Vercel → New Project → Import z GitHub → Framework: **Next.js**.
3. Zmienne środowiskowe (Vercel → Settings → Environment Variables):
   - `NEXT_PUBLIC_USERCOM_APP_ID`
   - `NEXT_PUBLIC_USERCOM_API_KEY`
   - `USERCOM_REST_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `SENDGRID_API_KEY`
   - `SENDGRID_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (np. `https://twojadomena.com`)
   - *(opcjonalnie)* `FIXER_API_KEY`

## 2) Stripe (płatności, BLIK, Apple/Google Pay)
1. Stripe Dashboard → **Developers → API keys** — skopiuj klucze.
2. **Payments → Payment methods** — włącz **BLIK**.
3. **Apple/Google Pay** — włącz w **Checkout** oraz zweryfikuj domenę.
4. **Webhook** — Developers → Webhooks → Add → URL: `https://twojadomena.com/api/webhook` → wybierz eventy `checkout.session.completed`, `payment_intent.succeeded` → skopiuj `STRIPE_WEBHOOK_SECRET` do Vercel.

## 3) SendGrid (e-maile)
1. Utwórz konto → **API Keys** → Full Access (lub Mail Send).  
2. **Sender Identity**: zweryfikuj domenę lub pojedynczy nadawca.  
3. Skonfiguruj `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL` w Vercel.

## 4) User.com
1. Skopiuj `APP_ID` i `API_KEY` do env (`NEXT_PUBLIC_USERCOM_APP_ID`, `NEXT_PUBLIC_USERCOM_API_KEY`).  
2. Jeśli używasz trackingu zdarzeń przez REST: ustaw `USERCOM_REST_API_KEY`.

## 5) Kursy walut (opcjonalnie Fixer)
1. Zarejestruj się w Fixer.io → `FIXER_API_KEY` do Vercel.  
2. Bez Fixera, w projekcie działa fallback **exchangerate.host**.

## 6) Admin (Decap CMS)
1. W `public/admin/config.yml` ustaw:
   ```yml
   repo: YOUR_GITHUB_USERNAME/arabian-luxe-ultra
   backend:
     name: github
     branch: main
   ```
2. Włącz GitHub OAuth dla Decap CMS (wg. dokumentacji) lub użyj Netlify Identity.  
3. Utwórz foldery:
   - `content/products/` — pliki JSON per produkt (możesz zacząć od skopiowania istniejących z `app/data`).
   - `content/pages/` — pliki SEO.  
4. Dodaj skrypt do `package.json`:
   ```json
   { "scripts": { "prebuild": "node cms/build-products.js" } }
   ```
   Dzięki temu przy każdym buildzie na Vercel, treści z CMS zostaną skompilowane do `app/data/products.json`.
5. Wejdź na `/admin` i zaloguj się przez GitHub; dodawaj/edytuj produkty, zapisz zmiany — CMS zrobi commit → nowy build w Vercel.

## 7) Test end‑to‑end
- `/pl/sklep` → dodaj do koszyka → **Checkout** — sprawdź Apple/Google Pay, **BLIK** (wybierz PLN).
- Stripe test: karta `4242 4242 4242 4242`, data w przyszłości, CVC dowolny.
- BLIK test: kod **123456** (jeśli dostępny w trybie testowym).
- Sprawdź czy po płatności przychodzi mail (SendGrid).

## 8) SEO i obrazy
- Podmień placeholdery w `/public/assets/` na licencjonowane zdjęcia (Dubaj, flakony itp.).
- Uzupełnij SEO w `/content/pages/home.json` dla wszystkich języków.

## 9) Bezpieczeństwo
- `/admin` — to panel Git-backed; dostęp kontroluje GitHub OAuth/Netlify Identity.  
- `/api/webhook` — **już** z weryfikacją sygnatury; nie włączaj body parsera.  
- W Stripe nie zapisuj kart — wszystko idzie przez Checkout/PI.

Powodzenia! ✨
