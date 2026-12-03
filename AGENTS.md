# Master Kanor Case

The canonical repository is `hillstreet-ph/master-kanor-case`. Production is `https://masterkanorcase.online`, served by Cloudflare Worker `master-kanor-case`. This project has no customer subscriptions.

## Development and validation

- Use Node 22 and the pnpm version pinned in `package.json`. Install with `pnpm install --frozen-lockfile`.
- Run `python3 scripts/scan-secrets.py`, `node --test scripts/automation/*.test.cjs`, `pnpm check`, `pnpm test -- --run`, `pnpm build`, and `pnpm test:e2e` as applicable. Install Chromium with `pnpm exec playwright install --with-deps chromium` in a compatible test environment.
- Use a branch and a pull request. Record which tests ran and whether they passed. A successful Cloudflare build does not establish browser, integration, or access-control test results.
- Cloudflare Workers Builds watches `main`. It runs `pnpm run build` and `npx --yes wrangler@4.170.0 deploy`. Verify the active Worker version and Git commit before reporting a release.

## Migration and production checks

- Verify the apex landing page, the `www` redirect, admin sign-in, and authenticated dossier access with an authorized test account. Keep an explicit distinction between a rendered login screen and a successful authenticated session.
- The Worker currently serves the frontend as static assets. Inspect the actual identity and backend destinations before changing API or authentication routes. Keep provider credentials in deployment secret stores.
- Legacy Pages project `master-kanor-case-app` has automatic builds disabled. The landing pages on `affidavit-abo.pages.dev` and `67d73887.affidavit-abo.pages.dev` redirect to the apex. Check private routes and backend consumers before changing broader routing.
- Treat the Manus evidence deployment as a migration source. Compare evidence manifests, hashes, authorized roles, and private workflows before retiring it. Preserve original evidence files and their checksums.
- Keep Cloudflare infrastructure within the owner's US$0 limit. Track project-scoped resources and verify free entitlements before provisioning. Preserve Access restrictions and require production verification before retiring older routes.
