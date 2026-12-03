import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const project = "hillstreet-ph/master-kanor-case";
const chat = "@cf/meta/llama-3.2-3b-instruct";
const embeddings = "@cf/baai/bge-small-en-v1.5";

function result(value) {
  return { content: [{ type: "text", text: JSON.stringify(value) }] };
}

function privateResponse(body, status) {
  return new Response(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function authorized(request, token) {
  const supplied = request.headers.get("Authorization");
  if (!token || !supplied?.startsWith("Bearer ") || supplied.length > 256) return false;
  const encoder = new TextEncoder();
  const [actual, expected] = await Promise.all(
    [supplied.slice(7), token].map(value => crypto.subtle.digest("SHA-256", encoder.encode(value))),
  );
  const actualBytes = new Uint8Array(actual);
  const expectedBytes = new Uint8Array(expected);
  let difference = 0;
  for (let index = 0; index < actualBytes.length; index++) {
    difference |= actualBytes[index] ^ expectedBytes[index];
  }
  return difference === 0;
}

function createServer(env) {
  const server = new McpServer({ name: "master-kanor-case-ai", version: "1.0.0" });
  const gateway = { id: env.GATEWAY_ID, skipCache: true, collectLog: false };

  server.registerTool("project_status", {
    description: "Identify this project's configured AI tools and supported data scope.",
    inputSchema: z.object({}),
    annotations: { readOnlyHint: true },
  }, async () => result({ project, chat, embeddings, searchNamespace: "public-docs" }));

  server.registerTool("ask_model", {
    description: "Run a bounded Workers AI prompt using public project information.",
    inputSchema: z.object({ prompt: z.string().trim().min(1).max(1200) }),
    annotations: { readOnlyHint: true },
  }, async ({ prompt }) => {
    try {
      const response = await env.AI.run(chat, {
        messages: [{ role: "user", content: prompt }],
        max_tokens: 128,
      }, { gateway });
      return result({ model: chat, response: response.response });
    } catch {
      return { ...result({ error: "Workers AI could not complete the request." }), isError: true };
    }
  });

  server.registerTool("search_project_vectors", {
    description: "Find indexed public project documents by meaning. Returns document IDs and scores.",
    inputSchema: z.object({ query: z.string().trim().min(1).max(600) }),
    annotations: { readOnlyHint: true },
  }, async ({ query }) => {
    try {
      const embedding = await env.AI.run(embeddings, { text: [query] }, { gateway });
      const response = await env.MEMORY.query(embedding.data[0], {
        namespace: "public-docs",
        topK: 3,
        returnMetadata: "none",
      });
      return result({ matches: response.matches.map(({ id, score }) => ({ id, score })) });
    } catch {
      return { ...result({ error: "Vector search could not complete the request." }), isError: true };
    }
  });

  return server;
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== "/mcp") return privateResponse(null, 404);
    if (!(await authorized(request, env.MCP_TOKEN))) return privateResponse(null, 401);

    const response = await createMcpHandler(() => createServer(env))(request, env, ctx);
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", "no-store");
    return new Response(response.body, { status: response.status, headers });
  },
};
