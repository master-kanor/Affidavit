import { betterAuth } from "better-auth";
import { admin, jwt, multiSession, twoFactor } from "better-auth/plugins";
import { oauthProvider } from "@better-auth/oauth-provider";
import { passkey } from "@better-auth/passkey";
import { Pool } from "pg";
import nodemailer from "nodemailer";

function required(name) {
  if (!process.env[name]?.trim()) throw new Error("Missing environment variable " + name);
  return process.env[name];
}

export const identityOrigin = new URL(required("BETTER_AUTH_URL"));
if (identityOrigin.href !== identityOrigin.origin + "/" ||
    (identityOrigin.protocol !== "https:" && identityOrigin.hostname !== "localhost")) {
  throw new Error("BETTER_AUTH_URL must be a single HTTPS origin, or localhost for development");
}

const secret = required("BETTER_AUTH_SECRET");
if (secret.length < 32) throw new Error("BETTER_AUTH_SECRET must have at least 32 characters");
export const database = new Pool({ connectionString: required("DATABASE_URL") });
const smtpPort = Number(process.env.SMTP_PORT || "587");
const mail = nodemailer.createTransport({
  host: required("SMTP_HOST"),
  port: smtpPort,
  secure: smtpPort === 465,
  requireTLS: smtpPort !== 465,
  auth: { user: required("SMTP_USER"), pass: required("SMTP_PASSWORD") },
});
const from = required("IDENTITY_MAIL_FROM");
function send(to, subject, url) {
  return mail.sendMail({ from, to, subject, text: subject + "\n\n" + url });
}
function provider(prefix) {
  const clientId = process.env[prefix + "_CLIENT_ID"];
  const clientSecret = process.env[prefix + "_CLIENT_SECRET"];
  if (Boolean(clientId) !== Boolean(clientSecret)) throw new Error(prefix + " OAuth configuration is incomplete");
  return clientId && clientSecret ? { clientId, clientSecret } : undefined;
}
const google = provider("GOOGLE");
const github = provider("GITHUB");

export const auth = betterAuth({
  appName: "HillStreet Identity",
  baseURL: identityOrigin.origin,
  secret,
  database,
  trustedOrigins: [identityOrigin.origin],
  disabledPaths: ["/token"],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 12,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => { await send(user.email, "Reset your HillStreet password", url); },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendVerificationEmail: async ({ user, url }) => { await send(user.email, "Verify your HillStreet email", url); },
  },
  socialProviders: { ...(google && { google }), ...(github && { github }) },
  session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
  plugins: [
    jwt({ disableSettingJwtHeader: true }),
    oauthProvider({ loginPage: "/sign-in", consentPage: "/consent" }),
    twoFactor({ issuer: "HillStreet Identity" }),
    passkey({ rpID: identityOrigin.hostname, origin: identityOrigin.origin, rpName: "HillStreet Identity", authenticatorSelection: { userVerification: "required" } }),
    admin(),
    multiSession(),
  ],
});
