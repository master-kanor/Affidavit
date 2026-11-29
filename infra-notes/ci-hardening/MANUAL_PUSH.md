# Manual workflow push runbook

The Databricks GitHub Connector app cannot write files under `.github/workflows/` until the `workflows: read and write` permission is approved for the installation on `hillstreet-ph/master-kanor-case`. Non-workflow file pushes work fine, so the hardened workflow contents are staged in this directory as plain text:

- `deploy-workers.yml.txt` — hardened Workers deploy workflow
- `deploy-all.yml.txt` — hardened full-stack deploy workflow (once staged)

## Apply from a local clone (org member with workflow push rights)

1. `git clone https://github.com/hillstreet-ph/master-kanor-case.git && cd master-kanor-case`
2. `git checkout infra/ci-acceptance-hardening`
3. `mkdir -p .github/workflows`
4. `cp infra-notes/ci-hardening/deploy-workers.yml.txt .github/workflows/deploy-workers.yml`
5. `cp infra-notes/ci-hardening/deploy-all.yml.txt .github/workflows/deploy-all.yml`
6. `git add .github/workflows/deploy-workers.yml .github/workflows/deploy-all.yml`
7. `git commit -m "ci: gate deploys on validated CI and add blocking acceptance checks"`
8. `git push origin infra/ci-acceptance-hardening`
9. Open the PR from `infra/ci-acceptance-hardening` to `main` (or ask Genie Code to open it — non-workflow PR operations work through the connector).

## What changes when these files land

- `deploy-workers` runs only after a successful `CI/CD Pipeline` run on `main` (workflow_run gate; workflow_dispatch retained as break-glass).
- Deployment verification is authoritative via the Cloudflare API: each worker (ai-gateway, evidence-proxy, api-handler) must have a recorded deployment or the job fails.
- Public HTTP smoke checks are WAF-aware: 403 with `cf-mitigated: challenge` is a warning (Bot Fight Mode challenges CI runner IPs on the free plan); any other non-200 or an unexplained 403 fails the job.
