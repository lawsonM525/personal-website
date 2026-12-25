# Partnership inquiry email alerts

The public form saves each inquiry privately in Supabase, then sends its details to `team@michellescomputer.com` through Resend. The email reply address is the brand contact.

Production settings:
- `RESEND_API_KEY`: sending-only key restricted to `mail.michellescomputer.com`.
- `PARTNERSHIP_NOTIFICATION_FROM`: `Michelle's Computer inquiries <inquiries@mail.michellescomputer.com>`.
- `PARTNERSHIP_NOTIFICATION_TO`: `team@michellescomputer.com`.

Provider acceptance is required before returning form success. A failed email leaves the inquiry saved and returns a retryable error. The browser retains the inquiry ID for retry; Resend uses that ID as its 24-hour idempotency key. No historical submissions are emailed automatically.

Tests cover inquiry content, reply routing, duplicate suppression, provider rejection and missing sender configuration. Run `node --experimental-strip-types --test tests/partnership-notification.test.mjs`.

Activation requires verified DNS, production settings, deployment and an end-to-end delivery check.
