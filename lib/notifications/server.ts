import "server-only"
import { sendReplyEmail, type ReplyEmailJob } from "./reply-email"
export function replyEmailsEnabled() { return process.env.REPLY_NOTIFICATIONS_ENABLED === "true" }
export async function notificationRpc<T>(name: string, body: Record<string, unknown> = {}): Promise<T> {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error("notification_database_not_configured")
  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/${name}`, {
    method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error("notification_database_unavailable")
  return await response.json()
}
export async function deliverReplyEmails() {
  if (!replyEmailsEnabled()) return { enabled: false, accepted: 0 }
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.REPLY_NOTIFICATION_FROM
  if (!apiKey || !from) throw new Error("reply_email_not_configured")
  const jobs = await notificationRpc<ReplyEmailJob[]>("reply_email_claim", { p_limit: 3 })
  let accepted = 0
  for (const job of jobs) {
    let result: { id: string | null; retry: boolean } = { id: null, retry: true }
    try { result = await sendReplyEmail(job, { apiKey, from }) }
    catch { /* Network failure: retain the job for a retry with the same key. */ }
    await notificationRpc("reply_email_finish", { p_id: job.id, p_lease_id: job.lease_id, p_provider_id: result.id, p_retry: result.retry })
    if (result.id) accepted++
  }
  return { enabled: true, accepted }
}
export async function deliverReplyEmailsSafely() {
  try { await deliverReplyEmails() }
  catch { console.error("reply_email_delivery_pending") }
}
