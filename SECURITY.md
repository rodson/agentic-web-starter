# Security Policy

## Supported versions

The `main` branch is the supported line while this project is pre-1.0. Security fixes land on `main` and are called out in `CHANGELOG.md`.

## Reporting a vulnerability

Please use GitHub's **private vulnerability reporting** on this repository, or open a security advisory draft. Do **not** open a public issue, PR, or discussion that includes exploit details. Include:

- affected component and version/commit,
- reproduction steps and impact,
- any suggested mitigation (optional).

Never paste real credentials, `.env.local` contents, production logs, or user data in a report.

## What this starter already guards

- `validateSameOriginWrite` (Sec-Fetch-Site) on mutating Route Handlers, checked by `npm run guard`.
- Zod input contracts, `src/env.ts` startup validation, `server-only` DB boundary, owner-scoped queries (`checkOwnership`).
- ESLint rules against forbidden Next.js 16 route-segment exports; CI gate with Playwright and migration checks.

These are examples for a starting point, not a security audit of your deployed app. Applications built from this template need their own threat model, rate limiting, CSP, dependency monitoring, and review of auth/authorization before production use.
