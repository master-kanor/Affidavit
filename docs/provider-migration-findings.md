# Provider migration findings

## GitHub billing lock

Official source: https://docs.github.com/en/billing/how-tos/troubleshooting/locked-account

GitHub says a billing lock can block GitHub Actions even on a free account after a failed authorization hold caused by Copilot, a budget increase, or another paid-feature attempt. The documented recovery is to open Billing & Licensing > Payment information, update or remove the payment method as appropriate, and trigger a new authorization. GitHub says successful payment processing unlocks the account, and processing can take up to 24 hours. If Billing shows no active subscription, balance, or payment issue, GitHub directs the account owner to contact support at https://support.github.com/contact.

Observed in this project: GitHub Actions run jobs were never started and the exact annotation was: "The job was not started because your account is locked due to a billing issue."

## Cloudflare Pages / Workers migration

Official sources:
- https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/
- https://developers.cloudflare.com/workers/static-assets/get-started/
- https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- https://developers.cloudflare.com/pages/configuration/custom-domains/

Cloudflare documents Workers Static Assets as an always-on replacement for Pages. The migration requires `name`, `compatibility_date`, and `assets.directory`; SPA projects should set `assets.not_found_handling` to `single-page-application`. Workers can be deployed by Wrangler or Cloudflare Builds and can use custom domains. Custom Domains require an active Cloudflare zone and a Worker; Cloudflare creates DNS records and certificates, but a custom domain cannot be created on a hostname with an existing CNAME unless the existing binding is removed/replaced through a supported operation.

Observed in this project: `wrangler pages deploy --project-name=affidavit` offered to create a new Pages project because the current token could not see that project. The prompt was cancelled to avoid a duplicate. The new Workers configuration passed `wrangler deploy --dry-run`, but both Wrangler 4.51.0 and 4.170.0 production deployments failed before upload with `fetch failed`, and Wrangler identified the cause as a connectivity issue. No Worker or hostname was created.

## Current repository migration state

`wrangler.jsonc` now uses Worker name `master-kanor-case`, static assets at `./dist/public`, SPA fallback, and apex/www custom-domain declarations. The official 87-page affidavit remains immutable and unchanged. The project still needs a successful remote Cloudflare publish and live hostname verification before deployment can be called complete.
