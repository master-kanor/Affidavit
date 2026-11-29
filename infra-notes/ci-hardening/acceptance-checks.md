# CI acceptance-hardening notes

## Scope

Gate Workers deployments behind validated CI and make acceptance checks authoritative.

## Rules implemented in this branch

1. `deploy-workers.yml` runs only after a successful `CI/CD Pipeline` run on `main` (`workflow_run` gate). Manual `workflow_dispatch` remains available for break-glass.
2. Deployment verification is authoritative via the Cloudflare API: every worker (`ai-gateway`, `evidence-proxy`, `api-handler`) must have a recorded deployment after `wrangler deploy`, or the job fails.
3. Public HTTP smoke checks are WAF-aware: HTTP 403 with `cf-mitigated: challenge` is a warning (Bot Fight Mode challenges CI runner IPs on the free plan); any other non-200 status, or a 403 without the challenge header, fails the job.
4. Routes: `/ai/*` -> ai-gateway, `/evidence/*` -> evidence-proxy, catch-all -> api-handler on api.masterkanorcase.online.

## Blocked on

- Databricks GitHub Connector app approval for `workflows: read and write` on this repository. Normal (non-workflow) file pushes work with the current installation.
