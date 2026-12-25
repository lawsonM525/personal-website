import { timingSafeEqual } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"
import { deliverReplyEmails } from "@/lib/notifications/server"
export const dynamic = "force-dynamic"
export const maxDuration = 60
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  const supplied = request.headers.get("authorization") || ""
  const expected = Buffer.from(`Bearer ${secret}`)
  const received = Buffer.from(supplied)
  if (!secret || received.length !== expected.length || !timingSafeEqual(received, expected)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try { return NextResponse.json(await deliverReplyEmails()) }
  catch { return NextResponse.json({ error: "Email delivery is pending." }, { status: 503 }) }
}
