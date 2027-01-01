"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { startCheckout } from "@/app/independent-study/join/actions";
import { Arrow } from "@/components/crown/arrow";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/workbooks/workbook-fields";
import { crown } from "@/lib/constants";
import {
  longDate, plans, pounds, yearGroups, type PaymentOption, type PlanKey, type Quote, type YearGroup,
} from "@/lib/independent-study/schedule";

export type Quotes = Record<PlanKey, Record<YearGroup, Record<PaymentOption, Quote | null>>>;

const monthsText = (months: number) => (months === 1 ? "1 month" : `${months} months`);

function Choice({ name, value, checked, onChange, children }: {
  name: string; value: string; checked: boolean; onChange: () => void; children: ReactNode;
}) {
  return (
    <label className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border-2 border-ink px-4 py-3 text-lg has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink has-[:focus-visible]:ring-offset-2 ${checked ? "bg-mist" : "bg-white"}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} required
        className="mt-1 h-5 w-5 shrink-0 border-2 border-ink text-ink focus:ring-0 focus:ring-offset-0" />
      <span className="min-w-0">{children}</span>
    </label>
  );
}

export function JoinForm({ quotes, initialPlan }: { quotes: Quotes; initialPlan: PlanKey }) {
  const [plan, setPlan] = useState(initialPlan);
  const [year, setYear] = useState<YearGroup | null>(null);
  const [chosen, setOption] = useState<PaymentOption>("quarterly");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  const available = year && quotes[plan][year];
  const option = available && !available[chosen] ? "quarterly" : chosen;
  const quote = available && available[option];
  const closed = Boolean(available && !available.quarterly);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!year || !quote) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "");
    setErrors({});
    startTransition(async () => {
      try {
        const result = await startCheckout({
          plan, year, option,
          parentName: value("parentName"), email: value("email"), childName: value("childName"),
          agree: (data.get("agree") === "on") as true,
          shownStart: quote.start, shownAmount: quote.dueNow, company: value("company"),
        });
        if ("url" in result) {
          window.location.assign(result.url);
          return;
        }
        setErrors({ ...result.fieldErrors, form: result.error });
        const first = form.elements.namedItem(Object.keys(result.fieldErrors ?? {})[0] ?? "");
        if (first instanceof HTMLElement) first.focus();
      } catch {
        setErrors({ form: "We couldn’t open the payment page. Nothing has been charged. Please try again." });
      }
    });
  }

  return (
    <form method="post" onSubmit={submit} className="space-y-10">
      <fieldset disabled={pending} className="min-w-0">
        <legend className="mb-3 text-xl font-bold">Programme</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {(Object.keys(plans) as PlanKey[]).map((key) => (
            <Choice key={key} name="plan" value={key} checked={plan === key} onChange={() => setPlan(key)}>
              <span className="font-semibold">{plans[key].name}</span>
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={pending} className="min-w-0">
        <legend className="mb-3 text-xl font-bold">Your child’s year group</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {yearGroups.map((group) => (
            <Choice key={group} name="year" value={group} checked={year === group} onChange={() => setYear(group)}>
              <span className="font-semibold">{group}</span>
            </Choice>
          ))}
        </div>
      </fieldset>

      {closed && (
        <p role="status" className="border-l-4 border-marigold bg-butter px-4 py-3 text-lg">
          Joining has closed for {year}. Email <a className="text-link" href={`mailto:${crown.email}`}>{crown.email}</a> and we’ll tell you what’s available.
        </p>
      )}

      {available && quote && (
        <>
          <fieldset disabled={pending} className="min-w-0">
            <legend className="mb-3 text-xl font-bold">How you’d like to pay</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["quarterly", "full"] as const).map((key) => {
                const q = available[key];
                return q && (
                  <Choice key={key} name="option" value={key} checked={option === key} onChange={() => setOption(key)}>
                    <span className="block font-semibold">
                      {key === "full" ? "Pay in full" : q.later.length ? "Pay every 3 months" : `Pay for ${monthsText(q.monthsNow)}`}
                    </span>
                    <span className="block">{pounds(q.dueNow)} today{key === "full" && ", with one month free"}</span>
                  </Choice>
                );
              })}
            </div>
            <div aria-live="polite" className="mt-5 bg-mist p-5 text-lg sm:p-6">
              <p>Starts {longDate(quote.start)}. Ends {longDate(quote.end)}.</p>
              <dl className="mt-3 divide-y divide-logo-teal border-y border-logo-teal tabular-nums">
                <div className="flex justify-between gap-4 py-3 font-bold"><dt>Today, for {monthsText(quote.monthsNow)}</dt><dd>{pounds(quote.dueNow)}</dd></div>
                {quote.later.map((payment) => (
                  <div key={payment.date} className="flex justify-between gap-4 py-3">
                    <dt>{longDate(payment.date)}, for {monthsText(payment.months)}</dt><dd>{pounds(payment.amount)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3">
                {quote.later.length
                  ? "We’ll save your card and take the later payments automatically. We’ll email you two weeks before each one, and you can stop them at any time before they are taken."
                  : "This is a single payment. Nothing else will be charged."}
              </p>
            </div>
          </fieldset>

          <fieldset disabled={pending} className="min-w-0 space-y-4">
            <legend className="mb-3 text-xl font-bold">Your details</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="parentName" label="Your name" required autoComplete="name" minLength={2} maxLength={120} error={errors.parentName} />
              <Field id="email" label="Your email" required type="email" autoComplete="email" maxLength={254} error={errors.email} />
              <Field id="childName" label="Your child’s full name" required autoComplete="off" minLength={2} maxLength={120} error={errors.childName} />
            </div>
            <input type="text" name="company" hidden tabIndex={-1} autoComplete="off" />
            <label className="flex cursor-pointer items-start gap-3 text-lg">
              <input type="checkbox" name="agree" required aria-invalid={!!errors.agree} aria-describedby={errors.agree ? "agree-error" : undefined}
                className="mt-1 h-5 w-5 shrink-0 rounded border-2 border-ink text-ink focus:ring-2 focus:ring-ink" />
              <span>
                I agree to the <Link className="underline underline-offset-4" href="/terms#independent-study" target="_blank">terms</Link>
                {quote.later.length > 0 && " and to the automatic payments shown above"}.
              </span>
            </label>
            <FieldError id="agree-error" message={errors.agree} />
          </fieldset>

          {errors.form && <p role="alert" className="border-l-4 border-marigold bg-butter px-4 py-3 text-lg">{errors.form}</p>}
          <Button type="submit" size="lg" disabled={pending} className="min-h-14 w-full rounded-lg px-6 text-lg font-semibold sm:w-auto">
            {pending ? "Opening secure payment…" : `Continue to pay ${pounds(quote.dueNow)}`} <Arrow />
          </Button>
        </>
      )}
    </form>
  );
}
