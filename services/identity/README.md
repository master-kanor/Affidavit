# HillStreet Identity service foundation

This isolated Node service configures Better Auth, PostgreSQL, SMTP, optional Google and GitHub sign-in, OpenID Connect, TOTP, recovery codes, trusted devices, passkeys, and administrative session controls.

## Staging prerequisites

- Run on Node 22 or newer with a dedicated PostgreSQL database and a least-privilege application identity. Set `DATABASE_URL`, `BETTER_AUTH_URL`, and an independently generated `BETTER_AUTH_SECRET` in the runtime. Use a stable HTTPS identity hostname. WebAuthn credentials bind to that hostname.
- Add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and `IDENTITY_MAIL_FROM` for a verified transactional sender. Add paired Google and GitHub OAuth client IDs and secrets only after their exact identity callbacks are registered at `/api/auth/callback/google` and `/api/auth/callback/github`.
- Install dependencies, generate a lockfile, run `npm run check`, and use the version-matched Better Auth CLI to generate and review schema changes before migrating the isolated staging database. The server does not migrate on startup.
- Implement the central sign-in, consent and security settings screens before registering client applications. Require authorization-code flow with S256 PKCE and exact registered callbacks. Keep application roles on the consuming app and key external identities on verified issuer and subject.
- Test password recovery, verification, passkey enrollment, session revocation, and social sign-in assurance. TOTP enrollment alone does not prove MFA on a social sign-in. Keep existing Supabase sessions and authorization in place until migration and rollback procedures are verified.

Current scope excludes client registrations, security audit persistence, application account linking UI, provider credentials, production infrastructure and account migration.
