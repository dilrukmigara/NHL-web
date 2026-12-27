# NLH Store

New Lathpadura Hardware storefront and password-protected inventory management at `/admin`. NLH Connect is an external service directory.

## Development

Use Node.js 22.13+ and npm. Run `npm ci` and `npm run build`. This is a Vinext / Cloudflare Workers project. It requires a compatible Workers runtime, not a static host.

- Use Neon Postgres for inventory. Apply `neon-schema.sql` once using a migration role. Set `DATABASE_URL` as a server-only secret for a role with usage on `nlh_store` and read/write access to its tables. Do not use the database owner for the app.
- Bind Cloudflare D1 as `DB` for admin sessions and rate limiting and R2 as `BUCKET` for photos.
- Apply the SQL migration in `drizzle/` to a new database. Sessions and login attempt tables are created on first login.
- Configure `NLH_ADMIN_PASSWORD` as a private runtime secret. Never commit credentials.
- The hosting manifest refers to the original Sites project. Configure your own deployment bindings and identity before deploying elsewhere.

This repository contains the application and sample assets. It does not include live inventory, uploaded photos, session data or secrets. Publishing source to GitHub does not move or redeploy the hosted site.
