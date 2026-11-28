// Centralized configuration for the external services the Affidavit portal integrates with.
// Values come from environment variables (Vite: VITE_* for browser-safe values only).
// Server-only secrets are never exposed here; they are read in server/_core/env.ts.

export interface ServiceConfig {
  github: { enabled: boolean };
  dockerhub: { enabled: boolean; repository: string | null };
  cloudflare: { enabled: boolean; accountId: string | null };
  supabase: { enabled: boolean; url: string | null; anonKey: string | null };
  linear: { enabled: boolean; teamKey: string };
  sentry: { enabled: boolean; dsn: string | null; org: string; project: string };
  databricks: { enabled: boolean };
}

function env(key: string): string | null {
  const v = import.meta.env[key];
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

export const integrations: ServiceConfig = {
  github: { enabled: true },
  dockerhub: {
    enabled: Boolean(env("VITE_DOCKERHUB_REPOSITORY")),
    repository: env("VITE_DOCKERHUB_REPOSITORY"),
  },
  cloudflare: {
    enabled: Boolean(env("VITE_CLOUDFLARE_ACCOUNT_ID")),
    accountId: env("VITE_CLOUDFLARE_ACCOUNT_ID"),
  },
  supabase: {
    enabled: Boolean(env("VITE_SUPABASE_URL") && env("VITE_SUPABASE_ANON_KEY")),
    url: env("VITE_SUPABASE_URL"),
    anonKey: env("VITE_SUPABASE_ANON_KEY"),
  },
  linear: { enabled: true, teamKey: env("VITE_LINEAR_TEAM_KEY") ?? "MAS" },
  sentry: {
    enabled: Boolean(env("VITE_SENTRY_DSN")),
    dsn: env("VITE_SENTRY_DSN"),
    org: env("VITE_SENTRY_ORG") ?? "hillstreet",
    project: env("VITE_SENTRY_PROJECT") ?? "affidavit",
  },
  databricks: { enabled: Boolean(env("VITE_DATABRICKS_HOST")) },
};

export function isIntegrationEnabled(name: keyof ServiceConfig): boolean {
  return Boolean(integrations[name].enabled);
}