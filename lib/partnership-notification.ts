export type PartnershipInquiry = {
  id: string;
  person: string;
  email: string;
  brand: string;
  website: string;
  idea: string;
  timing: string;
  budget: string;
};

type NotificationConfig = {
  apiKey: string;
  from: string;
  to: string[];
};

export function partnershipNotificationConfig(
  env: Record<string, string | undefined> = process.env,
): NotificationConfig {
  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.PARTNERSHIP_NOTIFICATION_FROM?.trim();
  const to = (env.PARTNERSHIP_NOTIFICATION_TO || "team@michellescomputer.com")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  if (!apiKey || !from || !to.length) {
    throw new Error("partnership_email_not_configured");
  }
  return { apiKey, from, to };
}

export function partnershipNotification(inquiry: PartnershipInquiry, config: NotificationConfig) {
  return {
    from: config.from,
    to: config.to,
    reply_to: inquiry.email,
    subject: `New partnership inquiry: ${inquiry.brand}`,
    text: [
      "New partnership inquiry from michellescomputer.com/partnerships",
      "",
      `Company: ${inquiry.brand}`,
      `Contact: ${inquiry.person}`,
      `Email: ${inquiry.email}`,
      `Website: ${inquiry.website || "Not provided"}`,
      `Budget (USD): ${inquiry.budget}`,
      `Timeline: ${inquiry.timing}`,
      "",
      "What they would like the audience to learn:",
      inquiry.idea,
      "",
      "Reply to this email to respond directly to the brand.",
      `Inquiry reference: ${inquiry.id}`,
    ].join("\n"),
  };
}

export async function sendPartnershipNotification(
  inquiry: PartnershipInquiry,
  config = partnershipNotificationConfig(),
  send: typeof fetch = fetch,
) {
  // A retry after a lost response uses the same key and does not send a second
  // email during Resend's 24-hour idempotency window.
  const response = await send("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `partnership-inquiry/${inquiry.id}`,
    },
    body: JSON.stringify(partnershipNotification(inquiry, config)),
    signal: AbortSignal.timeout(10000),
  });
  const result: unknown = await response.json().catch(() => null);
  if (
    !response.ok ||
    !result ||
    typeof result !== "object" ||
    !("id" in result) ||
    typeof result.id !== "string" ||
    !result.id
  ) {
    // Provider responses can contain personal data. Keep them out of logs and
    // public API responses.
    throw new Error("partnership_email_not_accepted");
  }
  return result.id;
}
