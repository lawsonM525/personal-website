# Partnership inquiry email alerts

The public form saves each inquiry privately in Supabase, then sends its details to `team@michellescomputer.com` through Resend. The email reply address is the brand contact.

Production settings:
- `RESEND_API_KEY`: sending-only key restricted to `mail.michellescomputer.com`.
- `PARTNERSHIP_NOTIFICATION_FROM`: `Michelle's Computer inquiries <inquiries@mail.michellescomputer.com>`.
- `PARTNERSHIP_NOTIFICATION_TO`: `team@michellescomputer.com`.

Provider acceptance is required before returning form success. A failed email leaves the inquiry saved and returns a retryable error. The browser retains the inquiry ID for retry; Resend uses that ID as its 24-hour idempotency key. No historical submissions are emailed automatically.

Tests cover inquiry content, reply routing, duplicate suppression, provider rejection and missing sender configuration. Run `node --experimental-strip-types --test tests/partnership-notification.test.mjs`.

## Activation confirmed

Enabled in production on 2026-12-24 (Pacific time). The dedicated sender is verified, its sending-only key is stored as a production secret, and deployment `dpl_3x3v7cmquqSKjdh6DPzv2V8CVBo2` is live.

A clearly labelled internal test submitted through the live form showed its success confirmation. Resend reported delivery and Gmail confirmed the message in the team inbox (UNREAD, INBOX), with the correct reply-to address.

- Inquiry reference: `cac94852-6c39-487f-a8d4-3478dda50815`
- Resend receipt: `01a2aacd-22b4-7226-a1e8-a6cc8a600c54`
- Gmail message: `1a2aacd2d5783992`

Existing incoming mail records and Future U email configuration were not changed. The Vercel account displays a failed-payment notice; its billing owner should resolve the open invoice to prevent service interruption.
