import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { feedbackRpc } from "@/lib/feedback/server";
import { feedbackRequestOrigin } from "@/lib/feedback/request-origin";
import { sendPartnershipNotification } from "@/lib/partnership-notification";

export const maxDuration = 30;

const shortText = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[^\r\n]+$/);
const inquiry = z
  .object({
    id: z.string().uuid(),
    person: shortText,
    email: z.string().trim().email().max(180),
    brand: shortText,
    website: z.string().trim().max(250),
    idea: z.string().trim().min(1).max(1500),
    timing: z.enum([
      "Within 4 weeks",
      "1–3 months",
      "Over 3 months",
      "Flexible",
    ]),
    budget: z.enum(["$10K–$20K", "$20K–$50K", "$50K+"]),
    fax: z.literal(""),
  })
  .strict();

function reply(status: number) {
  return NextResponse.json(
    { ok: status === 201 },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const origin = feedbackRequestOrigin(
    request.headers.get("host"),
    process.env.NODE_ENV === "production",
  );
  if (
    request.headers.get("origin") !== origin ||
    !request.headers.get("content-type")?.startsWith("application/json")
  )
    return reply(403);
  if (Number(request.headers.get("content-length")) > 16000) return reply(413);
  const raw = await request.text();
  if (raw.length > 16000) return reply(413);
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  const parsed = inquiry.safeParse(input);
  if (!parsed.success) return reply(400);
  const { id, person, email, brand, website, idea, timing, budget } =
    parsed.data;
  try {
    const saved = await feedbackRpc<boolean>(
      "submit_partnership_inquiry",
      undefined,
      {
        p_id: id,
        p_name: person,
        p_email: email,
        p_company: brand,
        p_website: website,
        p_idea: idea,
        p_timeline: timing,
        p_budget: budget,
      },
    );
    if (saved !== true) return reply(saved === false ? 429 : 503);
    // Store the inquiry first, then wait for the team email to be accepted.
    // On a transient email failure, the form retains the same request ID so a
    // retry can notify the team without inserting another inquiry.
    try {
      await sendPartnershipNotification(parsed.data);
    } catch {
      console.error("partnership_notification_failed", { inquiryId: id });
      return reply(503);
    }
    return reply(201);
  } catch {
    return reply(503);
  }
}
