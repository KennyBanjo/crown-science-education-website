import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { crown } from "@/lib/constants";
import { longDate, pounds } from "@/lib/independent-study/schedule";
import { changeCard, stopPayments } from "./actions";
import { loadPlan } from "./plan";

export const metadata: Metadata = {
  title: "Your payments | Crown Science Education",
  robots: { index: false },
};

const messages: Record<string, string> = {
  card: "Thank you. If you changed your card, we’ll use the new one for future payments.",
  processing: "We’re taking a payment at the moment, so we couldn’t stop it. Nothing has changed.",
  error: `Something went wrong, and nothing has changed. Please try again, or email ${crown.email}.`,
};

export default async function ManagePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { stop, result } = await searchParams;
  const plan = await loadPlan().catch((error) => {
    console.error("Loading a payment plan failed:", error);
    return null;
  });
  const email = <a className="text-link" href={`mailto:${crown.email}`}>{crown.email}</a>;
  const message = typeof result === "string" ? messages[result] : undefined;
  const confirming = stop === "1" && plan && !plan.stopped && !plan.overdue && !plan.processing && plan.upcoming.length > 0;

  return (
    <section className="page-container max-w-[860px] space-y-6 pb-24 pt-10 text-lg sm:text-xl lg:pt-16">
      <h1 className="text-[clamp(2rem,6vw,3.5rem)] leading-[1.12] tracking-[-.025em]">
        {confirming ? "Stop future payments?" : "Your Independent Study payments."}
      </h1>
      {message && <p role="status" className="border-l-4 border-marigold bg-butter px-4 py-3">{message}</p>}
      {!plan ? (
        <p>We couldn’t open your plan. Use the full link in our latest email, or email {email}.</p>
      ) : confirming ? (
        <>
          <p>We won’t charge your card again. {plan.childName}’s place will end on {longDate(plan.paidUntil)}.</p>
          <div className="flex flex-wrap items-center gap-6">
            <form action={stopPayments}>
              <input type="hidden" name="subscription" value={plan.subscription.id} />
              <Button type="submit" size="lg" className="min-h-14 rounded-lg px-6 text-lg font-semibold">Stop future payments</Button>
            </form>
            <Link className="text-link font-semibold" href="/independent-study/manage">Keep my payments</Link>
          </div>
        </>
      ) : (
        <>
          {plan.ended ? (
            <p>This plan has ended. We won’t charge your card again.</p>
          ) : plan.stopped ? (
            <p>Your payments have stopped. {plan.childName}’s place continues until {longDate(plan.paidUntil)}. To start again, email {email}.</p>
          ) : (
            <>
              {plan.overdue && (
                <p className="border-l-4 border-marigold bg-butter px-4 py-3">
                  Your last payment didn’t go through. Change your card below and we’ll try again. If you’d like to stop instead, email {email}.
                </p>
              )}
              {plan.processing && (
                <p className="border-l-4 border-marigold bg-butter px-4 py-3">
                  We’re taking a payment now. This can take a few hours. You can stop any later payments once it’s finished, or email {email}.
                </p>
              )}
              {plan.upcoming.length ? (
                <>
                  <p>These payments for {plan.childName} will be taken from your saved card.</p>
                  <dl className="divide-y divide-logo-teal border-y border-logo-teal tabular-nums">
                    {plan.upcoming.map(({ date, amount }) => (
                      <div key={date} className="flex justify-between gap-4 py-3"><dt>{longDate(date)}</dt><dd className="font-bold">{pounds(amount)}</dd></div>
                    ))}
                  </dl>
                </>
              ) : !plan.overdue && !plan.processing && <p>You have no more payments. {plan.childName}’s programme runs until {longDate(plan.end)}.</p>}
              {(plan.overdue || plan.processing || plan.upcoming.length > 0) && (
                <div className="flex flex-wrap items-center gap-6">
                  <form action={changeCard}>
                    <input type="hidden" name="subscription" value={plan.subscription.id} />
                    <Button type="submit" size="lg" className="min-h-14 rounded-lg px-6 text-lg font-semibold">Change card</Button>
                  </form>
                  {!plan.overdue && !plan.processing && (
                    <Link className="text-link font-semibold" href="/independent-study/manage?stop=1">Stop future payments</Link>
                  )}
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
