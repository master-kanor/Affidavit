# Cloudflare Workers Builds Setup Report

**Project:** Master Kanor Case Portal  
**Canonical organization:** HillStreet / `hillstreet-ph`  
**Canonical repository:** `https://github.com/hillstreet-ph/master-kanor-case`  
**Production domain:** `https://masterkanorcase.online`  
**Production branch:** `main`  
**Worker name:** `master-kanor-case`  
**Prepared:** 2026-12-03

## 1. Recommended free architecture

Use Cloudflare Workers Builds as the deployment runner. GitHub remains the source of truth, but GitHub-hosted Actions is not used for production deployment. Cloudflare pulls the repository, runs the build, and deploys the Worker when `main` changes.

Cloudflare documents Workers Builds as supporting GitHub and GitLab repositories. The Free plan currently includes 3,000 build minutes per month, one concurrent build, a 20-minute build timeout, 8 GB build memory, and 90-day build-log retention. Cloudflare Workers also documents a 100,000-request-per-day Free-plan limit, so the free path is appropriate for controlled launch traffic but should be monitored before public growth.

Sources: [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [Workers Builds limits and pricing](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/), [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)

## 2. Current repository alignment

The repository already contains the canonical Worker configuration:

```jsonc
{
  "name": "master-kanor-case",
  "assets": {
    "directory": "./dist/public",
    "not_found_handling": "single-page-application"
  },
  "vars": {
    "CORS_ALLOWED_ORIGIN": "https://masterkanorcase.online"
  }
}
```

The verified commands are:

```bash
pnpm check
pnpm test -- --run
pnpm validate:official-pdf
pnpm build
npx --yes wrangler@4.170.0 deploy --dry-run
pnpm test:e2e
```

The production build output is `dist/public`. The official affidavit remains a separate immutable source artifact. Do not place gallery images, video thumbnails, or evidence metadata inside the official text-only PDF.

The repository contains a deployment helper:

```bash
pnpm deploy:worker
```

The migration commit currently pushed to `main` is `8e893aae531d7f98b3882dcc2dc863043906cc3f`.

## 3. Exact Cloudflare dashboard setup

### Step 1 — Confirm account and domain

1. Sign in to the Cloudflare dashboard using the HillStreet account that owns the `masterkanorcase.online` zone.
2. Confirm the active zone is exactly `masterkanorcase.online`.
3. Keep SSL/TLS mode at **Full (Strict)**.
4. Do not delete or overwrite existing DNS records until their current purpose is identified.
5. Confirm that no existing Worker named `master-kanor-case` has been created accidentally. If it exists, use it; do not create a duplicate.

### Step 2 — Connect GitHub to Workers Builds

1. Open **Workers & Pages**.
2. Select **Create application** and choose **Workers** with Git integration, or open an existing `master-kanor-case` Worker and go to **Settings → Builds → Connect**.
3. Choose **GitHub**.
4. Install or authorize the **Cloudflare Workers and Pages** GitHub App.
5. In the GitHub App authorization screen, choose **Only select repositories** and select only:
   - `hillstreet-ph/master-kanor-case`
6. If GitHub asks for organization approval, a HillStreet organization owner or GitHub Apps Manager must approve it.
7. Return to Cloudflare and select:
   - Git account: `hillstreet-ph`
   - Repository: `master-kanor-case`
   - Branch: `main`

Cloudflare’s GitHub integration supports limiting access to selected repositories. Do not grant the Cloudflare app access to unrelated private repositories.

Source: [Cloudflare GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)

### Step 3 — Configure the Worker identity

Use these exact values:

| Setting | Value |
|---|---|
| Worker name | `master-kanor-case` |
| Repository root | `/` |
| Production branch | `main` |
| Build command | `pnpm build` |
| Deploy command | `npx --yes wrangler@4.170.0 deploy` |
| Preview command | `npx --yes wrangler@4.170.0 preview` |
| Node package manager | `pnpm` |
| Build output | Read from `wrangler.jsonc`; do not set a Pages-style `dist` directory separately |

The Worker name in the Cloudflare dashboard must match the `name` in `wrangler.jsonc`. A mismatch causes Workers Builds to fail.

Cloudflare’s build configuration distinguishes the build command from the deploy command. Do not configure both `pnpm build` and a deploy script that runs another build unless double-building is intentional. The values above build once and then deploy the generated assets.

Source: [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

### Step 4 — Configure build variables and secrets

Open **Worker → Settings → Build → Build variables and secrets**.

Safe non-secret build variables may include:

```text
NODE_VERSION=<the Node version used by the repository lockfile/toolchain>
PNPM_VERSION=10.4.1
```

Only add a frontend Supabase URL and publishable key if the actual client build requires them. Never add any `sb_secret`, legacy `service_role`, database password, GitHub token, Cloudflare token, Gemini key, or OpenRouter key to a browser-exposed `VITE_*` variable.

For runtime values, use **Settings → Variables and Secrets** or the Worker configuration. Keep server-only credentials in server-side Workers, Supabase Edge Functions, or another protected backend. A Supabase secret key bypasses RLS and must never be included in browser code or source control.

Sources: [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [Cloudflare build variables and secrets](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

### Step 5 — Deploy a preview first

1. Create a temporary branch from `main`, for example `deploy/cloudflare-workers-preview`.
2. Push a harmless documentation-only change.
3. Confirm Cloudflare creates a preview build and that the build log shows:
   - dependency installation succeeds;
   - `pnpm build` succeeds;
   - Wrangler reads `master-kanor-case`;
   - assets are uploaded from `dist/public`;
   - no secret appears in logs.
4. Open the preview URL and test the public landing page, SPA fallback, `/auth`, and the protected dossier route.
5. Delete the temporary branch after validation if it is no longer needed.

### Step 6 — Deploy production from `main`

1. Merge only verified changes into `main`.
2. In Workers Builds, confirm the production branch is `main`.
3. Push the deployment commit.
4. Open **Deployments → View build history**.
5. Confirm the production branch build creates a Worker version and promotes it to the active deployment.
6. Record the deployment ID and immutable deployment URL for rollback evidence.

## 4. Apex and `www` domain setup

The canonical public hostname is the apex:

```text
https://masterkanorcase.online
```

Recommended setup:

1. Attach `masterkanorcase.online` as the Worker Custom Domain.
2. Do not attach `www.masterkanorcase.online` to the same Worker as a second public origin if the required behavior is a redirect.
3. Create a proxied, originless DNS record for `www` only if required by the redirect rule.
4. Create a Cloudflare URL Redirect Rule:
   - incoming request: `https://www.*`
   - target: `https://${1}`
   - status: `301`
   - preserve query string: enabled
5. Enable **Always Use HTTPS** so HTTP requests do not create an avoidable extra redirect.
6. Verify that `/path?query=value` becomes `https://masterkanorcase.online/path?query=value`.

Cloudflare Custom Domains automatically manage certificates and DNS for the Worker hostname, but cannot be created while a conflicting CNAME already occupies the hostname. Cloudflare’s documented `www`-to-apex pattern uses a proxied originless record plus a redirect rule.

Sources: [Worker Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [Redirect www to root](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/)

Before applying this change, inspect the existing `www` record and the old Pages binding. Do not delete a record blindly; remove or replace it only after confirming it is the old deployment binding.

## 5. Hostname plan and safe rollout

Only the apex and `www` redirect should be activated in the first Workers Builds deployment. The other hostnames must not point to the static landing page as if their services exist.

| Hostname | Phase 1 action | Required implementation before activation |
|---|---|---|
| `masterkanorcase.online` | Worker Custom Domain; public landing page | Current static Worker and public routes |
| `www.masterkanorcase.online` | 301 redirect to apex | Redirect rule and proxied originless record |
| `app.masterkanorcase.online` | Leave unassigned | Authenticated customer dashboard, membership checks, Supabase session handling |
| `admin.masterkanorcase.online` | Leave unassigned | Admin Worker/app plus Cloudflare Access and Supabase role checks |
| `auth.masterkanorcase.online` | Leave unassigned | Exact Supabase/OAuth callback design and provider registration |
| `api.masterkanorcase.online` | Leave unassigned | Versioned API Worker, token audience, CORS, rate limits, authorization |
| `mcp.masterkanorcase.online/mcp` | Leave unassigned | Authenticated MCP endpoint, scoped tokens, tool authorization, audit logging |
| `docs.masterkanorcase.online` | Leave unassigned | Public documentation build and separate deployment binding |
| `hooks.masterkanorcase.online` | Leave unassigned | Signature verification, replay protection, idempotency, queueing, observability |
| `status.masterkanorcase.online` | Leave unassigned | Public status Worker with private diagnostics and health checks |

When a service is implemented, attach its hostname as a separate Custom Domain to the correct Worker. Cloudflare Custom Domains can coexist across different subdomains, such as `app`, `api`, and `status`, without changing the apex Worker.

## 6. Supabase authentication alignment

In the Supabase dashboard, open **Authentication → URL Configuration** and set:

```text
Site URL: https://masterkanorcase.online
```

Add only exact production redirect URLs used by the application, for example:

```text
https://masterkanorcase.online/auth/callback
```

Add `https://auth.masterkanorcase.online/...` only after that hostname is actually implemented and registered with each OAuth provider. Use preview wildcards only for controlled preview environments; do not use broad production wildcards.

Keep evidence authorization server-side. The browser may use a Supabase publishable/anon key with RLS, but raw evidence files, secret keys, service-role access, and privileged operations must remain behind authenticated backend checks.

Source: [Supabase Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)

## 7. Validation checklist after the first deployment

Run locally before pushing:

```bash
pnpm check
pnpm test -- --run
pnpm validate:official-pdf
pnpm build
npx --yes wrangler@4.170.0 deploy --dry-run
pnpm test:e2e
```

Then verify remotely:

```bash
curl -I https://masterkanorcase.online/
curl -I https://www.masterkanorcase.online/
curl -I https://masterkanorcase.online/auth
curl -I https://masterkanorcase.online/dossier
```

Expected results:

- Apex homepage: `200`.
- `www`: `301` to the apex.
- `/auth`: application route, not a platform 404.
- `/dossier`: authentication gate, with no evidence disclosure before login.
- Direct navigation to SPA routes: no Cloudflare or Worker 404.
- No credentials in JavaScript bundles, build logs, Git history, or public assets.
- Official affidavit checksum and page count unchanged.

After authenticated testing, verify Owner, Admin, and User permissions separately. Confirm a regular User cannot access Owner/Admin operations or confidential evidence. Confirm admin activity logging records evidence changes without recording secret values.

## 8. Rollback and incident procedure

1. Stop merging to `main`.
2. In Cloudflare Workers, open **Version History** and identify the last known-good deployment.
3. Roll back using the Cloudflare dashboard or Wrangler according to the current Workers rollback procedure.
4. Revert the bad Git commit in GitHub so the source of truth and deployed state converge again.
5. Re-run the local validation suite and deploy a corrected commit.
6. Keep the official 87-page affidavit artifact untouched throughout the rollback.

## 9. What cannot be completed from repository configuration alone

The following require an authorized Cloudflare dashboard session or API token with access to the HillStreet account and zone:

- Installing the Cloudflare GitHub App for `hillstreet-ph`.
- Creating or connecting the `master-kanor-case` Worker.
- Assigning the GitHub repository and production branch.
- Attaching the apex Custom Domain.
- Inspecting and safely replacing any old Pages CNAME binding.
- Creating the `www` redirect rule.
- Configuring Cloudflare Access for the future `admin` hostname.
- Confirming the live deployment with external HTTPS checks.

The previous deployment attempt did not complete these provider-side operations because Cloudflare API/MCP requests timed out before upload. The repository is prepared, but production must not be reported as live until the dashboard connection succeeds and the remote checks above return the expected results.

## References

- [1]: https://developers.cloudflare.com/workers/ci-cd/builds/ "Cloudflare Workers Builds"
- [2]: https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/ "Cloudflare GitHub integration"
- [3]: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/ "Workers Builds configuration"
- [4]: https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/ "Workers Builds limits and pricing"
- [5]: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/ "Cloudflare Worker Custom Domains"
- [6]: https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/ "Cloudflare www-to-apex redirect"
- [7]: https://supabase.com/docs/guides/auth/redirect-urls "Supabase Auth Redirect URLs"
- [8]: https://supabase.com/docs/guides/getting-started/api-keys "Supabase API keys and secret handling"
