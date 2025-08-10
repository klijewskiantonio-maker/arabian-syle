# Gałąź `ci-setup` — szybki start

1) Utwórz nową gałąź lokalnie:
   ```bash
   git checkout -b ci-setup
   ```

2) Skopiuj folder `.github/workflows/` oraz plik `README_CI.md` do repo (już są w tej paczce).

3) Ustaw **GitHub Secrets** (Repo → Settings → Secrets → Actions):
   - `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
   - `NEXT_PUBLIC_USERCOM_APP_ID`, `NEXT_PUBLIC_USERCOM_API_KEY`, `USERCOM_REST_API_KEY`
   - `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
   - `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`
   - *(opcjonalnie)* `FIXER_API_KEY`

4) Commit & push:
   ```bash
   git add .
   git commit -m "chore(ci): add GitHub Actions + Vercel preview"
   git push -u origin ci-setup
   ```

5) Otwórz Pull Request → GitHub odpali **CI** i **Preview Deploy** na Vercel dla tego PR.
