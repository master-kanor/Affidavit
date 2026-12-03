import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";

const env = { MCP_TOKEN: "test-only-secret", GATEWAY_ID: "test-gateway" };
function send(body, token = env.MCP_TOKEN, path = "/mcp", bindings = env) {
  return worker.fetch(new Request("https://test.example" + path, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json, text/event-stream",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, ...body }),
  }), bindings, {});
}

test("guards the MCP route and fails closed when the token is missing", async () => {
  assert.equal((await send({}, "invalid")).status, 401);
  assert.equal((await send({}, env.MCP_TOKEN, "/mcp", {})).status, 401);
  assert.equal((await send({}, env.MCP_TOKEN, "/")).status, 404);
});

test("advertises project-scoped tools", async () => {
  const response = await send({ method: "tools/list" });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  const payload = await response.text();
  for (const name of ["project_status", "ask_model", "search_project_vectors"]) {
    assert.match(payload, new RegExp(name));
  }
});

test("sends vector queries only to the public documentation namespace", async () => {
  const vector = [0.1, 0.2];
  const response = await send({
    method: "tools/call",
    params: { name: "search_project_vectors", arguments: { query: "setup" } },
  }, env.MCP_TOKEN, "/mcp", {
    ...env,
    AI: {
      async run(model, input, options) {
        assert.equal(model, "@cf/baai/bge-small-en-v1.5");
        assert.deepEqual(input.text, ["setup"]);
        assert.deepEqual(options.gateway, { id: "test-gateway", skipCache: true, collectLog: false });
        return { data: [vector] };
      },
    },
    MEMORY: {
      async query(input, options) {
        assert.deepEqual(input, vector);
        assert.deepEqual(options, { namespace: "public-docs", topK: 3, returnMetadata: "none" });
        return { matches: [{ id: "setup", score: 0.9, metadata: { ignored: true } }] };
      },
    },
  });
  const payload = await response.text();
  assert.match(payload, /setup/);
  assert.doesNotMatch(payload, /ignored|isError/);
});
