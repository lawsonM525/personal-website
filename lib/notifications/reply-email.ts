export type ReplyEmailJob = {
  id: string
  lease_id: string
  payload: { to: string; actor: string; title: string; path: string; unsubscribeToken: string; kind: "article_reply" | "project_comment" | "project_review" }
}
const origin = "https://michellescomputer.com"
export const validUnsubscribeToken = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]!))
export function replyEmail(job: ReplyEmailJob, from: string) {
  const { payload } = job
  if (!/^\/learn\/[a-z0-9-]+#comment-[a-f0-9-]{36}$/.test(payload.path) && !/^\/feedback\?project=[a-f0-9-]{36}$/.test(payload.path)) throw new Error("invalid_notification_path")
  if (!validUnsubscribeToken(payload.unsubscribeToken)) throw new Error("invalid_notification_token")
  const actor = payload.actor.replace(/[\r\n]/g, " ").slice(0, 60)
  const title = payload.title.replace(/[\r\n]/g, " ").slice(0, 180)
  const action = payload.kind === "article_reply" ? "replied to your comment" : "left feedback on your project"
  const headline = `${actor} ${action}`
  const url = origin + payload.path
  const unsubscribe = `${origin}/api/notifications/unsubscribe?token=${payload.unsubscribeToken}`
  return {
    from, to: [payload.to], subject: `${headline} · Michelle’s Computer`,
    text: `${headline} on Michelle’s Computer.\n\n${title}\n\nRead and reply: ${url}\n\nYou’re receiving this because someone responded to your comment or project. Replies to this email aren’t posted; use the link above to respond.\n\nTurn off reply emails: ${unsubscribe}`,
    html: `<html><body style="margin:0;background:#faf7ed;color:#10203a;font-family:Arial,sans-serif"><main style="max-width:560px;margin:32px auto;padding:28px"><p style="color:#0646df">Michelle’s Computer</p><h1 style="font-size:24px;line-height:1.3">${escape(headline)}</h1><p>${escape(title)}</p><p style="margin:28px 0"><a style="display:inline-block;background:#d7ff45;color:#10203a;padding:14px 20px;border-radius:10px;font-weight:bold" href="${escape(url)}">Read and reply →</a></p><p style="font-size:14px;line-height:1.6">You’re receiving this because someone responded to your comment or project. Replies to this email aren’t posted; use the link above to respond.</p><p style="font-size:14px"><a href="${escape(unsubscribe)}">Turn off reply emails</a></p></main></body></html>`,
    headers: { "List-Unsubscribe": `<${unsubscribe}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  }
}
export async function sendReplyEmail(job: ReplyEmailJob, config: { apiKey: string; from: string }, send: typeof fetch = fetch) {
  const response = await send("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json", "Idempotency-Key": `reply/${job.id}` },
    body: JSON.stringify(replyEmail(job, config.from)), signal: AbortSignal.timeout(5000),
  })
  const data = await response.json().catch(() => null)
  if (response.ok && typeof data?.id === "string") return { id: data.id, retry: false }
  return { id: null, retry: response.status === 429 || response.status >= 500 || response.status === 409 }
}
