---
name: DB schema push
description: How to apply DB schema changes in this monorepo
---

## Command
```
pnpm --filter @workspace/db run push
```

Run after any schema change in `lib/db/src/schema/`.

**Why:** Tables don't auto-create on server start. The `push` command uses drizzle-kit to sync schema to PostgreSQL.

**How to apply:** After adding/modifying any file in `lib/db/src/schema/`, export it from `lib/db/src/schema/index.ts`, then run push.

## Tables (as of 2026-06-06)
- users, otps, whatsapp_sessions, facebook_accounts, instagram_accounts, auto_reply_rules, message_logs (+ senderName column added), api_keys (encrypted)
