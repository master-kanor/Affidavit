# Master Kanor Case

**Owner:** [HillStreet](https://github.com/hillstreet-ph)  
**Canonical repository:** [hillstreet-ph/master-kanor-case](https://github.com/hillstreet-ph/master-kanor-case)  
**Canonical public site:** [masterkanorcase.online](https://masterkanorcase.online/)

Master Kanor Case is a HillStreet project. The public landing site and private case-review portal have separate access requirements. Keep the case-review and admin routes scoped to authorized users. This project has no customer subscriptions.

<!-- coderabbit-ai-generated:v1 -->

<!-- coderabbit-ai-generated-section:v1:4c390f857309a8bdaa0eadf68907ebdb854bef758933200f73f84f7f231c40a1 -->

The live Cloudflare Pages project is `affidavit` and deploys from `main`. Its Pages hostname is `affidavit-abo.pages.dev`. The planned project name is `master-kanor-case`; see the [deployment audit](DEPLOYMENT_AUDIT_NOTES.md#consolidation-status).

<!-- /coderabbit-ai-generated:v1 -->

The existing D1 inventory includes `affidavit-db` and `affidavit-staging`. Record and verify their active bindings and data before moving them to `master-kanor-case-db` and `master-kanor-case-db-staging`. The canonical frontend project name for a verified cutover is `master-kanor-case-app`.

The name “affidavit” still applies to case documents and affidavit workflows.
