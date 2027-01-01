import type { Metadata } from "next";
import { PrimaryLink } from "@/components/crown/booking-link";
import { crown } from "@/lib/constants";
import { longDate } from "@/lib/independent-study/schedule";
import { getStripe, PROGRAMME } from "@/lib/independent-study/stripe";

export const metadata: Metadata = { title: "Thank you | Crown Science Education", robots: { index: false } };

async function paidStart(sessionId: unknown): Promise<string | null> {
  const stripe = getStripe();
  if (!stripe || typeof sessionId !== "string" || !/^cs_\w{10,200}$/.test(sessionId)) return null;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" && session.metadata?.programme === PROGRAMME ? session.metadata.start : null;
  } catch {
    return null;
  }
}

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ session_id?: string | string[] }> }) {
  const start = await paidStart((await searchParams).session_id);
  return (
    <section className="page-container max-w-[860px] space-y-6 pb-24 pt-10 text-lg sm:text-xl lg:pt-16">
      <h1 className="text-[clamp(2rem,6vw,3.5rem)] leading-[1.12] tracking-[-.025em]">
        {start ? "Thank you. Your child has a place." : "We’re checking your payment."}
      </h1>
      {start ? (
        <>
          <p>We’ve received your payment, and your confirmation is on its way by email.</p>
          <p>Next, we’ll email you to arrange the Quick Diagnostic. Your child completes it before they start on {longDate(start)}.</p>
        </>
      ) : (
        <p>If you’ve paid, we’ll email you a confirmation shortly. Please don’t pay again. If nothing arrives within an hour, email us.</p>
      )}
      <p>Any questions? Email <a className="text-link" href={`mailto:${crown.email}`}>{crown.email}</a>.</p>
      <PrimaryLink href="/">Back to the homepage</PrimaryLink>
    </section>
  );
}
