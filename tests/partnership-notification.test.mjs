import test from 'node:test'
import assert from 'node:assert/strict'
import { partnershipNotificationConfig, sendPartnershipNotification } from '../lib/partnership-notification.ts'

const inquiry = {
  id: 'd31cfa85-04a0-4e3e-a0eb-1fae4dbfe90a',
  person: 'Brand contact', email: 'contact@example.com', brand: 'Example Brand',
  website: 'example.com', idea: 'Explain our new product.\nShow a real project.',
  timing: '1–3 months', budget: '$10K–$20K',
}
const config = { apiKey: 'test-only-key', from: 'Inquiries <notifications@example.com>', to: ['team@michellescomputer.com'] }

test('the internal notification includes the brief and replies go to the brand, not the notification sender', async () => {
  let request
  const id = await sendPartnershipNotification(inquiry, config, async (url, init) => {
    request = { url, ...init, payload: JSON.parse(init.body) }
    return Response.json({ id: 'accepted-message' })
  })
  assert.equal(id, 'accepted-message')
  assert.equal(request.url, 'https://api.resend.com/emails')
  assert.deepEqual(request.payload.to, ['team@michellescomputer.com'])
  assert.equal(request.payload.reply_to, inquiry.email)
  assert.equal(request.payload.subject, 'New partnership inquiry: Example Brand')
  for (const value of [inquiry.person, inquiry.email, inquiry.brand, inquiry.website, inquiry.idea, inquiry.timing, inquiry.budget, inquiry.id]) assert.ok(request.payload.text.includes(value), value)
  assert.ok(!request.payload.text.includes(config.apiKey))
  assert.ok(!('html' in request.payload), 'Untrusted brief text is not rendered as HTML')
})

test('retries keep one idempotency key and identical content; a separate inquiry gets a different key', async () => {
  const requests = []
  const send = async (_, init) => { requests.push(init); return Response.json({ id: 'accepted-message' }) }
  await sendPartnershipNotification(inquiry, config, send)
  await sendPartnershipNotification(inquiry, config, send)
  await sendPartnershipNotification({ ...inquiry, id: '9fd16352-7a7c-420e-8ac0-6f0233753e02' }, config, send)
  assert.equal(requests[0].headers['Idempotency-Key'], requests[1].headers['Idempotency-Key'])
  assert.equal(requests[0].body, requests[1].body)
  assert.notEqual(requests[0].headers['Idempotency-Key'], requests[2].headers['Idempotency-Key'])
})

test('provider rejection, missing acceptance IDs and unreadable responses fail instead of reporting success or leaking provider details', async () => {
  for (const response of [Response.json({ message: 'private provider details' }, { status: 429 }), Response.json({}), new Response('unreadable')]) {
    await assert.rejects(sendPartnershipNotification(inquiry, config, async () => response), { message: 'partnership_email_not_accepted' })
  }
  await assert.rejects(sendPartnershipNotification(inquiry, config, async () => { throw new Error('timeout') }), { message: 'timeout' })
})

test('a verified sender and key are required; routing is server-configured, never chosen by a public form submitter', () => {
  for (const env of [{}, { RESEND_API_KEY: 'test' }, { PARTNERSHIP_NOTIFICATION_FROM: 'notifications@example.com' }]) assert.throws(() => partnershipNotificationConfig(env), /not_configured/)
  const defaults = partnershipNotificationConfig({ RESEND_API_KEY: 'test', PARTNERSHIP_NOTIFICATION_FROM: 'notifications@example.com' })
  assert.deepEqual(defaults.to, ['team@michellescomputer.com'])
  assert.deepEqual(partnershipNotificationConfig({ RESEND_API_KEY: 'test', PARTNERSHIP_NOTIFICATION_FROM: 'notifications@example.com', PARTNERSHIP_NOTIFICATION_TO: 'one@example.com, two@example.com' }).to, ['one@example.com', 'two@example.com'])
})
