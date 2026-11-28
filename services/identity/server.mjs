import express from "express";
import { toNodeHandler } from "better-auth/node";
import { oauthProviderAuthServerMetadata, oauthProviderOpenIdConfigMetadata } from "@better-auth/oauth-provider";
import { auth, database } from "./auth.mjs";

const app = express();
app.disable("x-powered-by");
app.get("/healthz", async (_req, res) => {
  try {
    await database.query("SELECT 1");
    res.json({ status: "ok" });
  } catch {
    res.status(503).json({ status: "unavailable" });
  }
});
function metadata(handler) {
  return async (_req, res) => {
    const response = await handler();
    res.status(response.status);
    response.headers.forEach((value, key) => res.set(key, value));
    res.send(await response.text());
  };
}
app.get("/.well-known/oauth-authorization-server/api/auth", metadata(oauthProviderAuthServerMetadata(auth)));
app.get("/api/auth/.well-known/openid-configuration", metadata(oauthProviderOpenIdConfigMetadata(auth)));
app.all("/api/auth/*authPath", toNodeHandler(auth));
app.listen(Number(process.env.PORT || 3000), "0.0.0.0");
