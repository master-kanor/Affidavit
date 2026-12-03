# Master Kanor Case AI

The AI Worker runs separately from the case portal. Its `/mcp` endpoint requires a Worker secret named `MCP_TOKEN`. The three read-only MCP tools identify the project, call Workers AI through `mkcase-gateway`, and search the `public-docs` namespace of `mkcase-memory` for document IDs.

## Deployment

Use Node 22 or later. Run `npm ci`, `npm test`, and `npm exec -- wrangler deploy --dry-run` from this directory. Deploy with `npm run deploy`. Store a randomly generated token through `npm exec -- wrangler secret put MCP_TOKEN` using a secure input. The endpoint returns HTTP 401 if the secret or a matching bearer token is absent.

Use Workers Free to enforce the inference quota. The Worker fixes the model IDs, caps prompt and output sizes, disables gateway cache and prompt logging on its requests, and returns only IDs and scores for vector matches. Keep the vector namespace limited to public project documentation. Existing case evidence and private app data require a separate authorized data flow.

## GitHub Copilot

Copy the server entry from `github-mcp.json` into the repository's **Settings → Copilot → MCP servers** configuration. Preserve existing server entries. Under **Settings → Secrets and variables → Agents**, store `COPILOT_MCP_MKCASE_AUTH` with the complete Authorization header value, including the Bearer prefix. GitHub makes this secret available to the MCP configuration. Use repository-scoped credentials.

Validate from an entitled Copilot session by calling `project_status` and running `search_project_vectors` for “Node build and release”. Vectorize accepted an upsert for the public setup fixture `mkcase-build-and-release`. A Copilot session depends on the repository's policies and available GitHub plan quota.

## AI Search

The account has a private crawler for the case portal. The Worker uses Vectorize for project retrieval. AI Search has separately metered ingestion, storage, and queries. Verify a hard account-level spend limit and an approved data source before connecting it to an agent.
