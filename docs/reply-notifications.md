# Direct-reply email notifications

Resend sends a short notification with the author's public name, article/project title, a direct conversation link, and an unsubscribe link. It never includes the recipient's address in public API responses, the reply text in logs, or reaction notifications.

- Article replies notify the immediate parent comment's author, including nested replies.
- Feedback exchange comments and structured reviews notify the project owner. The exchange has no per-comment reply target, so it does not notify every participant when the owner posts an update.
- Self-replies, hidden content, blocked members, unverified addresses, and opted-out recipients are skipped.
- Only new inserts produce events; historical comments are not backfilled.
- Members can disable/re-enable reply emails beside their profile. Each email also supports unsubscribe without signing in. Opening the unsubscribe page only asks for confirmation; a POST changes the preference. Mailbox one-click unsubscribe uses that same POST route.

## Delivery

Database triggers enqueue events in the same transaction as the reply. The request schedules delivery using Next.js `after`, so email failures do not make a successfully posted comment look unsuccessful. A protected Vercel cron runs every five minutes for retries. The Vercel project is on Pro.

Claims have a five-minute lease and unique lease ID. Concurrent workers cannot claim the same live lease, and an expired worker cannot acknowledge a replacement lease. Provider requests use a stable event-based idempotency key and payload. Retries stop after six attempts or 20 hours, inside Resend's 24-hour idempotency window. Sent jobs are never reclaimed. A crash after provider acceptance can be retried with the same key. Hidden content and changed preferences are checked again before claiming.

Provider acceptance is not proof of inbox delivery. Production activation still needs a verified sender, a Resend key and a delivered test.

## Server-only settings

- `RESEND_API_KEY`: sending-only key restricted to the verified website notification domain.
- `REPLY_NOTIFICATION_FROM`: `Michelle's Computer <replies@mail.michellescomputer.com>`.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key for the website's Supabase project, never a `NEXT_PUBLIC_` variable.
- `CRON_SECRET`: random secret for the scheduled delivery endpoint.
- `REPLY_NOTIFICATIONS_ENABLED=true`: set only after sender setup. Defaults to disabled.

Use only the website Supabase project `mhjxejxkdxuwypddgcxl`. Future U is a separate application and its keys, domain and flows must remain unchanged.

## Deployment state

Migration `202612240001_reply_notifications.sql` was applied in isolation and the empty queue was verified. The remote database's older migrations are not recorded in CLI history, even though their tables exist. Do not push the entire migration directory blindly. The isolated migration staging directory used for this release is `/tmp/mc-reply-migration`.

Production has the server-only database key and cron secret. The website uses the dedicated `mail.michellescomputer.com` sender in the signed-in Resend team. DNS records have been added; verification, the restricted sending key and delivered tests are the remaining activation gates. Do not announce notifications as active before that final delivery check.

## Validation

- Unit tests cover email links, escaping, idempotency and temporary/permanent provider failures.
- Postgres integration tests cover no backfill, direct/nested recipients, self-replies, moderation, verified addresses, opt-out, lease recovery, stale acknowledgements, expiry, project feedback and private permissions.
- Run the Postgres tests with an optional locally installed `@electric-sql/pglite`:
  `PGLITE_TEST_MODULE=/absolute/path/to/pglite/dist/index.js node --experimental-strip-types --test tests/reply-email.test.mjs tests/reply-notifications-db.test.mjs tests/learn-discussion.test.mjs`
- Next.js production build passes.
