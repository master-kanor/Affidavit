# Master Kanor Case

HillStreet owns and maintains this project at [hillstreet-ph/master-kanor-case](https://github.com/hillstreet-ph/master-kanor-case). The canonical public domain is [masterkanorcase.online](https://masterkanorcase.online/).

The apex runs on the Cloudflare Worker `master-kanor-case`. Keep the public landing page separate from authenticated dossier and administrator access. This project has no customer subscriptions.

## Production deployment

Cloudflare Workers Builds watches `main` in this repository for the `master-kanor-case` Worker. It runs `pnpm run build` followed by `npx --yes wrangler@4.170.0 deploy`. Preview builds are disabled.

The canonical public entry is `https://masterkanorcase.online/`. The `www` hostname redirects to the apex, and the root of the `admin` hostname redirects to `https://masterkanorcase.online/admin`. Verify the public landing page, administrator sign-in, and authenticated dossier access after each release.
