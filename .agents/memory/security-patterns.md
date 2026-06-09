---
name: Security patterns
description: Auth middleware, rate limiting, and user isolation conventions in the API server
---

## Auth Middleware
- Location: `artifacts/api-server/src/middleware/auth.ts`
- All routes (except `/api/auth/*` and webhooks) MUST use `requireAuth` middleware
- userId always read from `req.session.userId!` — NEVER from `req.body.userId` or `req.query.userId`

**Why:** Old routes used `uid(req)` which fell back to body/query params, allowing cross-user data access.

**How to apply:** Import `requireAuth` and add as first middleware in every router: `router.get("/", requireAuth, handler)`

## Rate Limiting
- Global: 300 req / 15 min on `/api`
- Auth routes: 20 req / 15 min on login/register
- Package: `express-rate-limit` installed in `@workspace/api-server`

## Encryption
- AES-256-GCM, key from env `ENCRYPTION_KEY` (falls back to padded dev key)
- Helper: `artifacts/api-server/src/lib/encryption.ts` — `encrypt()`, `decrypt()`, `maskKey()`
- API keys stored encrypted in `api_keys` table, frontend only receives masked values (e.g. `sk••••••••9abc`)

## User Isolation
- Every DB query for user data must include `.where(eq(table.userId, userId))` using session userId
- WhatsApp session owner-only: routes use session userId, no URL params for user targeting
