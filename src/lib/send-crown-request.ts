interface Message {
  subject: string;
  text: string;
  html?: string;
}

function settings() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  const to = process.env.ORDER_EMAIL_TO?.split(",").map((s) => s.trim()).filter(Boolean);
  return apiKey && from && to?.length ? { apiKey, from, to } : null;
}

/** Sends to Crown, or to a parent. The key stops a retry sending the same email twice. */
export async function sendEmail(
  { parentEmail, toCrown, idempotencyKey, ...content }: Message & { parentEmail: string; toCrown?: boolean; idempotencyKey: string },
): Promise<void> {
  const config = settings();
  if (!config) throw new Error("Email is missing RESEND_API_KEY, ORDER_EMAIL_FROM or ORDER_EMAIL_TO.");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      from: config.from,
      to: toCrown ? config.to : [parentEmail],
      reply_to: toCrown ? parentEmail : config.to[0],
      ...content,
    }),
  });
  if (!response.ok) throw new Error(`Resend returned ${response.status}`);
}

// Crown must receive the request before we acknowledge it to the parent.
export async function sendCrownRequest(
  parentEmail: string,
  { request, confirmation }: { request: Message; confirmation: Message },
): Promise<{ success: true } | { success: false; error: string }> {
  const config = settings();
  if (!config) {
    console.error("Request delivery is missing RESEND_API_KEY, ORDER_EMAIL_FROM or ORDER_EMAIL_TO.");
    return { success: false, error: "We can’t accept requests right now. Please try again later." };
  }
  const { apiKey, from, to } = config;

  const send = async (recipients: string[], replyTo: string, content: Message) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: recipients, reply_to: replyTo, ...content }),
    });
    if (!response.ok) throw new Error(`Resend returned ${response.status}`);
  };

  try {
    await send(to, parentEmail, request);
  } catch (error) {
    console.error("Request to Crown failed:", error);
    return { success: false, error: "We couldn’t send your request. Please try again." };
  }

  // A failed confirmation must not prompt the parent to submit a duplicate.
  try {
    await send([parentEmail], to[0], confirmation);
  } catch (error) {
    console.error("Request confirmation to parent failed:", error);
  }
  return { success: true };
}
