# GitHub Actions (CI + Vercel Preview)

## Workflows
- `.github/workflows/ci.yml` — install, lint, (optional) type-check, **build** na `push`/`PR` do `main`.
- `.github/workflows/vercel-preview.yml` — **Preview Deploy** na każdy PR (wymaga tokenów Vercel).

## Wymagane Secrets (repo → Settings → Secrets → Actions)
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- `NEXT_PUBLIC_USERCOM_APP_ID`, `NEXT_PUBLIC_USERCOM_API_KEY`, `USERCOM_REST_API_KEY`
- `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
- `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL`
- `NEXT_PUBLIC_SITE_URL`
- (opcjonalnie) `FIXER_API_KEY`

> Utrzymuj te same ENV w Vercel i jako **GitHub Secrets**, aby build w CI był zgodny ze środowiskiem.
