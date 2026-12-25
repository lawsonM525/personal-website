import { NextRequest } from "next/server"
import { feedbackRequestOrigin } from "@/lib/feedback/request-origin"
import { feedbackResponse, feedbackRpc, feedbackSession, type FeedbackSession } from "@/lib/feedback/server"
import { replyEmailsEnabled } from "@/lib/notifications/server"
export const dynamic = "force-dynamic"
export async function GET(request: NextRequest) {
  let session: FeedbackSession | null = null
  try {
    session = await feedbackSession(request)
    if (!session) return feedbackResponse({ error: "Sign in to manage reply emails." }, 401)
    if (!replyEmailsEnabled()) return feedbackResponse({ available: false }, 200, session)
    return feedbackResponse({ available: true, enabled: await feedbackRpc("reply_email_preference", session.access_token) }, 200, session)
  } catch { return feedbackResponse({ error: "Your email preferences couldn’t load." }, 503, session) }
}
export async function POST(request: NextRequest) {
  let session: FeedbackSession | null = null
  try {
    if (request.headers.get("origin") !== feedbackRequestOrigin(request.headers.get("host"), process.env.NODE_ENV === "production") || !request.headers.get("content-type")?.startsWith("application/json")) return feedbackResponse({ error: "Open your profile to continue." }, 403)
    session = await feedbackSession(request)
    if (!session) return feedbackResponse({ error: "Sign in to manage reply emails." }, 401)
    if (!replyEmailsEnabled()) return feedbackResponse({ error: "Reply emails are being connected." }, 503, session)
    const raw = await request.text()
    if (raw.length > 100) return feedbackResponse({ error: "Choose an email preference." }, 400, session)
    const data = JSON.parse(raw)
    if (typeof data?.enabled !== "boolean") return feedbackResponse({ error: "Choose an email preference." }, 400, session)
    return feedbackResponse({ enabled: await feedbackRpc("reply_email_preference", session.access_token, { p_enabled: data.enabled }) }, 200, session)
  } catch { return feedbackResponse({ error: "Your email preference couldn’t save. Try again." }, 503, session) }
}
