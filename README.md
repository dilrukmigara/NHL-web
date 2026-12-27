# NLH Store

New Lathpadura Hardware storefront and password-protected inventory management at `/admin`. NLH Connect is an external service directory.

## Development

Use Node.js 22.13+ and npm. Run `npm ci` and `npm run build`. This is a Vinext / Cloudflare Workers project. It requires a compatible Workers runtime, not a static host.

- Bind Cloudflare D1 as `DB` and R2 as `BUCKET`.
- Apply the SQL migration in `drizzle/` to a new database. Sessions and login attempt tables are created on first login.
- Configure `NLH_ADMIN_PASSWORD` as a private runtime secret. Never commit credentials.
- The hosting manifest refers to the original Sites project. Configure your own deployment bindings and identity before deploying elsewhere.

This repository contains the application and sample assets. It does not include live inventory, uploaded photos, session data or secrets. Publishing source to GitHub does not move or redeploy the hosted site.
