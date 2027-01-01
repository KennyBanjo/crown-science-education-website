import { timingSafeEqual } from "node:crypto";
import { reminderEmail } from "@/lib/independent-study/emails";
import { manageLink } from "@/lib/independent-study/manage-link";
import { paymentToRemind, type LaterPayment } from "@/lib/independent-study/schedule";
import { getStripe, PROGRAMME } from "@/lib/independent-study/stripe";
import { sendEmail } from "@/lib/send-crown-request";

export const maxDuration = 300;

function authorised(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Runs daily (vercel.json). Emails each family two weeks before a payment. */
export async function GET(request: Request) {
  if (!authorised(request)) return new Response("Not allowed", { status: 401 });
  const stripe = getStripe();
  if (!stripe) return new Response("Payments are not set up", { status: 503 });

  const now = new Date();
  let sent = 0;
  let failed = 0;
  for (const status of ["trialing", "active", "past_due"] as const) {
    for await (const subscription of stripe.subscriptions.list({ status, limit: 100, expand: ["data.customer"] })) {
      const m = subscription.metadata;
      if (m.programme !== PROGRAMME) continue;
      try {
        const later: LaterPayment[] = JSON.parse(m.later);
        const payment = paymentToRemind(later, m.reminded, now);
        // Nothing to remind about if the parent has already stopped this payment.
        if (!payment || m.stopped) continue;
        const customer = subscription.customer;
        if (typeof customer === "string" || customer.deleted || !customer.email) throw new Error("no customer email");
        await sendEmail({
          ...reminderEmail(m.parentName, m.childName, payment, payment === later.at(-1), manageLink(subscription.id)),
          parentEmail: customer.email,
          idempotencyKey: `${subscription.id}-reminder-${payment.date}`,
        });
        await stripe.subscriptions.update(subscription.id, { metadata: { reminded: payment.date } });
        sent++;
      } catch (error) {
        failed++;
        console.error(`Reminder for ${subscription.id} failed:`, error);
      }
    }
  }
  return Response.json({ sent, failed }, { status: failed ? 500 : 200 });
}
