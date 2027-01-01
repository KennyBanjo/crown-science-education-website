import { cookies } from "next/headers";
import { MANAGE_COOKIE, readToken } from "@/lib/independent-study/manage-link";
import { paidUntil, paymentInProgress, upcomingPayments, type LaterPayment } from "@/lib/independent-study/schedule";
import { getStripe, PROGRAMME } from "@/lib/independent-study/stripe";

/** The plan whose private link was opened in this browser, with the payments still to come. */
export async function loadPlan() {
  const id = readToken((await cookies()).get(MANAGE_COOKIE)?.value);
  const stripe = getStripe();
  if (!id || !stripe) return null;
  const subscription = await stripe.subscriptions.retrieve(id, { expand: ["customer", "latest_invoice"] });
  const m = subscription.metadata;
  const customer = subscription.customer;
  if (m.programme !== PROGRAMME || typeof customer === "string" || customer.deleted) return null;

  const now = Date.now() / 1000;
  const later: LaterPayment[] = JSON.parse(m.later);
  const upcoming = upcomingPayments(later, now);
  const overdue = subscription.status === "past_due" || subscription.status === "unpaid";
  const invoice = typeof subscription.latest_invoice === "object" ? subscription.latest_invoice : null;
  const ended = subscription.status === "canceled";
  return {
    stripe, subscription, customer,
    parentName: m.parentName, childName: m.childName, end: m.end,
    paidUntil: paidUntil(upcoming, m.end),
    upcoming,
    overdue,
    processing: !overdue && !ended && m.stopped !== "yes" && paymentInProgress(later, now, invoice),
    stopped: ended || m.stopped === "yes",
    ended,
  };
}
