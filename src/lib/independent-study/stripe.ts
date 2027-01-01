import Stripe from "stripe";
import { chargeTime, laterPaymentsText, longDate, plans, type LaterPayment, type PlanKey, type Quote } from "./schedule";

export const PROGRAMME = "independent-study";

let client: Stripe | undefined;
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return (client ??= new Stripe(key));
}

export interface Joiner { parentName: string; email: string; childName: string }

/** One product per plan, created the first time it is needed in test or live mode. */
async function productFor(stripe: Stripe, plan: PlanKey): Promise<string> {
  const id = `crown_independent_study_${plan}`;
  try {
    return (await stripe.products.retrieve(id)).id;
  } catch (error) {
    if (!(error instanceof Stripe.errors.StripeError) || error.code !== "resource_missing") throw error;
  }
  try {
    return (await stripe.products.create({ id, name: `Independent Study Programme: ${plans[plan].name}` })).id;
  } catch (error) {
    // Another checkout created it a moment earlier.
    if (error instanceof Stripe.errors.StripeError && error.code === "resource_already_exists") return id;
    throw error;
  }
}

/** What the parent agrees to, shown beside the pay button as well as on our form. */
export function agreementText(quote: Quote): string {
  if (!quote.later.length) return "This is a single payment. Nothing else will be charged.";
  return `We’ll save your card and charge it automatically: ${laterPaymentsText(quote.later)}. `
    + "Payments then stop. We’ll email you two weeks before each one, and you can stop future payments at any time before they are taken.";
}

export async function createCheckout(stripe: Stripe, quote: Quote, joiner: Joiner, origin: string): Promise<string> {
  const product = await productFor(stripe, quote.plan);
  const metadata = {
    programme: PROGRAMME,
    plan: quote.plan,
    option: quote.option,
    year: quote.year,
    start: quote.start,
    end: quote.end,
    parentName: joiner.parentName,
    childName: joiner.childName,
    later: JSON.stringify(quote.later),
    agreedAt: new Date().toISOString(),
  };
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    // Cards (with Apple Pay and Google Pay) can all be charged again for renewals.
    allowed_payment_method_types: ["card"],
    // Later charges are in pounds, so the first one is too.
    adaptive_pricing: { enabled: false },
    customer_creation: "always",
    customer_email: joiner.email,
    line_items: [{
      quantity: 1,
      price_data: { currency: "gbp", product, unit_amount: quote.dueNow },
    }],
    metadata,
    payment_intent_data: {
      description: `Independent Study: ${plans[quote.plan].name}, ${quote.year}, from ${longDate(quote.start)}`,
      metadata: { programme: PROGRAMME },
      ...(quote.later.length && { setup_future_usage: "off_session" as const }),
    },
    custom_text: { submit: { message: agreementText(quote) } },
    // Short-lived, so a price or start date can't be used long after it closes.
    expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
    success_url: `${origin}/independent-study/welcome?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/independent-study/join?plan=${quote.plan}`,
  });
  if (!session.url) throw new Error("Stripe returned no checkout address");
  return session.url;
}

/**
 * The subscription phases after the first payment. It starts now without charging,
 * so the parent can manage it straight away, and the first charge is the first renewal.
 */
export function renewalPhases(plan: PlanKey, product: string, later: LaterPayment[], metadata: Record<string, string>) {
  const items = ({ amount, months }: LaterPayment) => [{
    quantity: 1,
    price_data: {
      currency: "gbp", product, unit_amount: amount,
      recurring: { interval: "month" as const, interval_count: months },
    },
  }];
  const shared = { metadata, proration_behavior: "none" as const, description: `Independent Study: ${plans[plan].name}` };
  return [
    { ...shared, items: items(later[0]), trial: true, end_date: chargeTime(later[0].date) },
    ...later.map((payment) => ({
      ...shared,
      items: items(payment),
      billing_cycle_anchor: "phase_start" as const,
      duration: { interval: "month" as const, interval_count: payment.months },
    })),
  ];
}

const idOf = (value: string | { id: string } | null) => (typeof value === "string" ? value : value?.id);

/** Whether the first payment has been refunded in full. */
export async function isRefunded(stripe: Stripe, session: Stripe.Checkout.Session): Promise<boolean> {
  const intentId = idOf(session.payment_intent);
  if (!intentId) return false;
  const intent = await stripe.paymentIntents.retrieve(intentId, { expand: ["latest_charge"] });
  return typeof intent.latest_charge === "object" && intent.latest_charge?.refunded === true;
}

/** A full refund means the family has left, so nothing more may be charged. */
export async function cancelRenewals(stripe: Stripe, customer: string): Promise<void> {
  for await (const schedule of stripe.subscriptionSchedules.list({ customer, limit: 100 })) {
    if (schedule.metadata?.programme !== PROGRAMME) continue;
    if (schedule.status !== "active" && schedule.status !== "not_started") continue;
    await stripe.subscriptionSchedules.cancel(schedule.id, { invoice_now: false, prorate: false });
  }
}

/**
 * Returns the subscription id, or null when there is nothing more to pay.
 * Safe to call again for the same checkout: each checkout has its own customer.
 */
export async function scheduleRenewals(stripe: Stripe, session: Stripe.Checkout.Session): Promise<string | null> {
  const metadata = session.metadata ?? {};
  const later: LaterPayment[] = JSON.parse(metadata.later ?? "[]");
  if (!later.length) return null;

  const customer = idOf(session.customer);
  const intentId = idOf(session.payment_intent);
  if (!customer || !intentId) throw new Error(`Checkout ${session.id} has no customer or payment`);

  const existing = await stripe.subscriptionSchedules.list({ customer, limit: 1 });
  if (existing.data.length) return idOf(existing.data[0].subscription) ?? null;

  const intent = await stripe.paymentIntents.retrieve(intentId);
  const card = idOf(intent.payment_method);
  if (!card) throw new Error(`Checkout ${session.id} has no saved card`);

  // Renewals use the customer's default card, which is also what parents change later.
  // The key stops a repeated event from undoing a parent's change of card.
  await stripe.customers.update(customer, { invoice_settings: { default_payment_method: card } }, { idempotencyKey: `card-${session.id}` });
  const plan = metadata.plan as PlanKey;
  const schedule = await stripe.subscriptionSchedules.create({
    customer,
    start_date: "now",
    end_behavior: "cancel",
    default_settings: { collection_method: "charge_automatically" },
    metadata,
    phases: renewalPhases(plan, await productFor(stripe, plan), later, metadata),
  }, { idempotencyKey: `renewals-${session.id}` });
  return idOf(schedule.subscription) ?? null;
}

/**
 * Ends the plan when the months already paid for run out. Stripe won't cancel a
 * scheduled subscription directly, so this drops every later phase in one call.
 */
export async function stopRenewals(stripe: Stripe, subscription: Stripe.Subscription): Promise<void> {
  const scheduleId = idOf(subscription.schedule);
  if (!scheduleId) throw new Error(`Subscription ${subscription.id} has no schedule`);
  const schedule = await stripe.subscriptionSchedules.retrieve(scheduleId);
  const current = schedule.phases.find((phase) => phase.start_date === schedule.current_phase?.start_date);
  if (!current) throw new Error(`Schedule ${scheduleId} has no current phase`);
  await stripe.subscriptionSchedules.update(scheduleId, {
    end_behavior: "cancel",
    proration_behavior: "none",
    phases: [{
      items: current.items.map((item) => ({ price: idOf(item.price), quantity: item.quantity })),
      start_date: current.start_date,
      end_date: current.end_date,
      trial_end: current.trial_end ?? undefined,
      proration_behavior: "none",
      metadata: { ...current.metadata, stopped: "yes" },
    }],
  });
}

/** Stripe's own page for changing the saved card, and nothing else. */
export async function cardPage(stripe: Stripe, customer: string, returnUrl: string): Promise<string> {
  const existing = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
  const configuration = existing.data.find((item) => item.metadata?.programme === PROGRAMME)
    ?? await stripe.billingPortal.configurations.create({
      metadata: { programme: PROGRAMME },
      features: { payment_method_update: { enabled: true } },
    });
  const session = await stripe.billingPortal.sessions.create({
    customer,
    configuration: configuration.id,
    return_url: returnUrl,
    flow_data: {
      type: "payment_method_update",
      after_completion: { type: "redirect", redirect: { return_url: returnUrl } },
    },
  });
  return session.url;
}
