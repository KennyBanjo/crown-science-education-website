import type Stripe from "stripe";
import { endedEmail, enrolmentEmails, failedPaymentEmails, stoppedEmails, type Enrolment } from "@/lib/independent-study/emails";
import { endedEarly, paidUntil, upcomingPayments, type PlanKey } from "@/lib/independent-study/schedule";
import { manageLink } from "@/lib/independent-study/manage-link";
import { cancelRenewals, getStripe, isRefunded, PROGRAMME, scheduleRenewals } from "@/lib/independent-study/stripe";
import { sendEmail } from "@/lib/send-crown-request";

const idOf = (value: string | { id: string }) => (typeof value === "string" ? value : value.id);

/** The parent's address now. Crown may have corrected it since an event or invoice was created. */
async function currentEmail(stripe: Stripe, customer: string | { id: string }) {
  const found = await stripe.customers.retrieve(idOf(customer));
  return found.deleted ? null : found.email;
}

async function enrol(stripe: Stripe, session: Stripe.Checkout.Session) {
  const m = session.metadata ?? {};
  const email = session.customer_details?.email ?? session.customer_email;
  if (!email) throw new Error(`Checkout ${session.id} has no email`);

  // A retry can arrive after Crown has already refunded the family.
  if (await isRefunded(stripe, session)) return;

  let failure: unknown;
  let link: string | null = null;
  try {
    const subscription = await scheduleRenewals(stripe, session);
    link = subscription && manageLink(subscription);
  } catch (error) {
    failure = error;
  }

  // Crown hears about a paid family even if the renewals need another attempt.
  const enrolment: Enrolment = {
    parentName: m.parentName, childName: m.childName, email,
    plan: m.plan as PlanKey, year: m.year, option: m.option, start: m.start, end: m.end,
    paid: session.amount_total ?? 0, later: JSON.parse(m.later ?? "[]"),
  };
  const emails = enrolmentEmails(enrolment, !failure, link);
  await sendEmail({
    ...emails.crown, parentEmail: email, toCrown: true,
    idempotencyKey: `${session.id}-crown-${failure ? "check" : "ready"}`,
  });
  if (failure) throw failure; // Stripe retries the event, and the parent's email follows with a working link.
  await sendEmail({ ...emails.parent, parentEmail: email, idempotencyKey: `${session.id}-parent` });
}

async function paymentFailed(stripe: Stripe, event: Stripe.InvoicePaymentFailedEvent) {
  const invoice = event.data.object;
  const details = invoice.parent?.subscription_details;
  const m = details?.metadata;
  if (!details && invoice.billing_reason?.startsWith("subscription")) {
    throw new Error("The webhook endpoint uses an old Stripe API version, so failed payments can't be matched to a family.");
  }
  // Stripe retries several times. One email each is enough.
  if (!details || m?.programme !== PROGRAMME || !invoice.customer || invoice.attempt_count > 1) return;
  const parentEmail = await currentEmail(stripe, invoice.customer);
  if (!parentEmail) return;
  const subscription = idOf(details.subscription);
  const emails = failedPaymentEmails(m.parentName, m.childName, parentEmail, invoice.amount_due, manageLink(subscription));
  await sendEmail({ ...emails.crown, toCrown: true, parentEmail, idempotencyKey: `${invoice.id}-failed-crown` });
  await sendEmail({ ...emails.parent, parentEmail, idempotencyKey: `${invoice.id}-failed-parent` });
}

/** Confirms to both sides that a parent has stopped future payments. */
async function paymentsStopped(stripe: Stripe, event: Stripe.CustomerSubscriptionUpdatedEvent) {
  const subscription = event.data.object;
  const m = subscription.metadata;
  const before = event.data.previous_attributes?.metadata;
  if (m.programme !== PROGRAMME || m.stopped !== "yes" || !before || !("stopped" in before)) return;
  const parentEmail = await currentEmail(stripe, subscription.customer);
  if (!parentEmail) return;
  const until = paidUntil(upcomingPayments(JSON.parse(m.later), event.created), m.end);
  const emails = stoppedEmails(m.parentName, m.childName, until);
  await sendEmail({ ...emails.crown, toCrown: true, parentEmail, idempotencyKey: `${subscription.id}-stopped-crown` });
  await sendEmail({ ...emails.parent, parentEmail, idempotencyKey: `${subscription.id}-stopped-parent` });
}

/** Tells Crown when a plan ends early, such as after every retry has failed. */
async function planEnded(stripe: Stripe, event: Stripe.CustomerSubscriptionDeletedEvent) {
  const subscription = event.data.object;
  const m = subscription.metadata;
  if (m.programme !== PROGRAMME || m.stopped || !endedEarly(subscription.ended_at ?? 0, m.end)) return;
  const parentEmail = await currentEmail(stripe, subscription.customer);
  if (!parentEmail) return;
  const unpaid = subscription.cancellation_details?.reason === "payment_failed";
  await sendEmail({
    ...endedEmail(m.parentName, m.childName, parentEmail, unpaid),
    toCrown: true, parentEmail, idempotencyKey: `${subscription.id}-ended`,
  });
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return new Response("Payments are not set up", { status: 503 });

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(await request.text(), request.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      // This account also takes payments that have nothing to do with this programme.
      if (session.metadata?.programme === PROGRAMME && session.payment_status === "paid") await enrol(stripe, session);
    } else if (event.type === "invoice.payment_failed") {
      await paymentFailed(stripe, event);
    } else if (event.type === "customer.subscription.deleted") {
      await planEnded(stripe, event);
    } else if (event.type === "customer.subscription.updated") {
      await paymentsStopped(stripe, event);
    } else if (event.type === "charge.refunded") {
      // Only the first payment carries this metadata. Refunding a later one doesn't end the plan.
      const charge = event.data.object;
      if (charge.metadata.programme === PROGRAMME && charge.refunded && charge.customer) {
        await cancelRenewals(stripe, idOf(charge.customer));
      }
    }
  } catch (error) {
    console.error(`Stripe event ${event.id} (${event.type}) failed:`, error);
    return new Response("Failed, please retry", { status: 500 });
  }
  return new Response("ok");
}
