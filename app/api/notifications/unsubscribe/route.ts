import { NextRequest } from "next/server"
import { notificationRpc } from "@/lib/notifications/server"
import { validUnsubscribeToken } from "@/lib/notifications/reply-email"
export const dynamic = "force-dynamic"
function page(message: string, token?: string, status = 200) {
  return new Response(`<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reply emails · Michelle’s Computer</title></head><body style="background:#faf7ed;color:#10203a;font:18px/1.6 system-ui;max-width:520px;margin:60px auto;padding:24px"><h1>Reply emails</h1><p>${message}</p>${token ? `<form method="post"><input type="hidden" name="token" value="${token}"><button style="background:#d7ff45;color:#10203a;padding:12px 18px;border-radius:10px;font:inherit">Turn off reply emails</button></form>` : ''}<p><a href="/feedback">Back to Michelle’s Computer</a></p></body></html>`, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer", "X-Robots-Tag": "noindex, nofollow", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" } })
}
export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token")
  return validUnsubscribeToken(token) ? page("Turn off emails about replies to your comments and feedback on your projects? You can turn them back on from your profile.", token) : page("This email preferences link is incomplete. Open the link from your notification email.", undefined, 400)
}
export async function POST(request: NextRequest) {
  const raw = await request.text()
  if (raw.length > 500) return page("This email preferences link is invalid.", undefined, 400)
  const form = new URLSearchParams(raw)
  const token = request.nextUrl.searchParams.get("token") || form.get("token")
  if (!validUnsubscribeToken(token)) return page("This email preferences link is invalid.", undefined, 400)
  try { await notificationRpc("reply_email_unsubscribe", { p_token: token }); return page("Reply emails are turned off. You can still read and join conversations on the website.") }
  catch { return page("Your preference couldn’t save. Please try again.", token, 503) }
}
