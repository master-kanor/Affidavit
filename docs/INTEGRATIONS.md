# Service Integrations

Affidavit reuses existing accounts/configs across seven services. Secrets live in
GitHub Actions / Cloudflare secret store; never in source. See `.env.example`.

| Service | Purpose | Config source | Env vars |
|---|---|---|---|
| GitHub | CI/CD, source control | GitHub Actions | `GITHUB_TOKEN` (Actions) |
| Docker Hub | Container registry | Docker Hub (masterkanor org) | `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, `DOCKERHUB_REPOSITORY` |
| Cloudflare | Pages hosting, R2 storage, Workers | Cloudflare Pages project | `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `R2_*` |
| Supabase | Database, auth, RLS | Supabase project | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| Linear | Issue tracking (team `MAS`) | Linear workspace | `LINEAR_API_KEY`, `LINEAR_TEAM_KEY` |
| Sentry | Error monitoring (org `hillstreet`) | Sentry project | `VITE_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT` |
| Databricks | Data pipeline (workspace `hillstreet-workspace`) | Databricks workspace | `DATABRICKS_HOST`, `DATABRICKS_TOKEN`, `DATABRICKS_WAREHOUSE_ID` |

## Client-side config
`client/src/lib/integrations.ts` exposes a typed `integrations` object reading
VITE_* env vars; use `isIntegrationEnabled(name)` to gate features.

## Sentry
Initialized in `client/src/App.tsx` only when `VITE_SENTRY_DSN` is set
(sample rate 0.1 traces, 1.0 on error). No-op otherwise.

## Docker
Build locally: `docker build -t masterkanor/affidavit .`
Push via GitHub Actions (Docker Hub creds from secrets).