"use client";

import * as React from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CrownDots } from "@/components/crown/crown-mark";
import { submitWorkbookOrder } from "@/app/workbooks/actions";
import { BUNDLE_PRICES, workbookTotal, type WorkbookCourse } from "@/lib/workbooks";
import { cn } from "@/lib/utils";

interface Props {
  course: WorkbookCourse;
  groups: { subject: string; topics: WorkbookCourse["topics"] }[];
}

const inputClass =
  "w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-[15px] leading-6 text-ink placeholder:text-ink-muted/60 focus:border-petrol focus:outline-none focus:ring-2 focus:ring-petrol/30";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-[13px] font-medium text-destructive">
      {message}
    </p>
  );
}

export function WorkbookOrderForm({ course, groups }: Props) {
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [delivery, setDelivery] = React.useState<"collection" | "post">("collection");
  const [pending, startTransition] = React.useTransition();
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [done, setDone] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  const count = selected.size;
  const total = workbookTotal(count);
  const fullPrice = count * BUNDLE_PRICES[1];
  const saving = fullPrice - total;
  const multiSubject = groups.length > 1;

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const setGroup = (ids: string[], on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
      return next;
    });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFormError(null);
    startTransition(async () => {
      const result = await submitWorkbookOrder({
        courseSlug: course.slug,
        topicIds: Array.from(selected),
        notSure: String(data.get("notSure") ?? ""),
        fullName: String(data.get("fullName") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        delivery,
        address: String(data.get("address") ?? ""),
        company: String(data.get("company") ?? ""),
      });
      if (result.success) {
        setErrors({});
        setDone(true);
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      setErrors(result.fieldErrors ?? {});
      setFormError(result.error);
    });
  };

  if (done) {
    return (
      <div className="space-y-4 rounded-3xl bg-mist p-8 md:p-10" role="status">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-petrol text-white">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="text-[1.75rem] leading-9 text-ink md:text-[1.75rem] md:leading-9">Thank you, your order request is in.</h2>
        <p className="text-[17px] leading-[27px] text-ink-muted">
          We&rsquo;ll be in touch shortly to confirm your workbooks
          {delivery === "post" ? ", the postage cost" : ""} and how to pay. Nothing has been charged yet.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="scroll-mt-28 space-y-8" aria-describedby={formError ? "order-form-error" : undefined}>
      {/* Topics */}
      <fieldset className="space-y-5" aria-describedby={errors.topicIds ? "topics-error" : undefined}>
        <legend className="eyebrow">Choose your topics</legend>
        {groups.map((group) => {
          const ids = group.topics.map((t) => t.id);
          const allOn = ids.every((id) => selected.has(id));
          return (
            <div key={group.subject} className="space-y-2">
              {multiSubject && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <p className="font-sans text-[17px] font-semibold text-ink">{group.subject}</p>
                  <button
                    type="button"
                    onClick={() => setGroup(ids, !allOn)}
                    className="min-h-11 rounded-full px-3 text-[13px] font-semibold text-petrol hover:underline"
                  >
                    {allOn ? `Clear ${group.subject}` : `Select all ${group.subject}`}
                  </button>
                </div>
              )}
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
                {group.topics.map((topic) => {
                  const checked = selected.has(topic.id);
                  return (
                    <li key={topic.id}>
                      <label
                        className={cn(
                          "flex cursor-pointer items-start gap-4 px-4 py-4 transition-colors md:px-5",
                          checked ? "bg-butter/60" : "hover:bg-cream"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(topic.id)}
                          className="mt-1 h-5 w-5 shrink-0 rounded border-line text-petrol focus:ring-petrol"
                        />
                        <span className="w-16 shrink-0 pt-0.5 text-[15px] font-semibold tabular-nums text-[#C77A1F]">
                          {topic.number.replace(/^(Topic|Unit)\s+/i, "")}
                        </span>
                        <span className="min-w-0 space-y-1">
                          <span className="block text-[17px] leading-6 text-ink">
                            {topic.name}
                            {topic.separateOnly && (
                              <span className="ml-2 inline-block rounded-full bg-mist px-2 py-0.5 align-middle text-[12px] font-semibold text-petrol">
                                Separate science only
                              </span>
                            )}
                          </span>
                          <span className="block text-[14px] leading-[22px] text-ink-muted">{topic.covers}</span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
        <FieldError id="topics-error" message={errors.topicIds} />
      </fieldset>

      {/* Not sure */}
      <div className="space-y-2">
        <label htmlFor="notSure" className="block text-[15px] font-semibold text-ink">
          Not sure? Tell us your child&rsquo;s school and what they are struggling with
        </label>
        <p className="text-[14px] leading-[22px] text-ink-muted">
          We&rsquo;ll check the exam board and units with the school&rsquo;s name and suggest the right workbooks.
        </p>
        <textarea id="notSure" name="notSure" rows={3} maxLength={1000} className={inputClass} aria-invalid={!!errors.notSure} />
        <FieldError id="notSure-error" message={errors.notSure} />
      </div>

      {/* Price summary */}
      <div className="flex flex-col gap-4 rounded-2xl border-l-4 border-[#F29A38] bg-butter/60 p-5 sm:flex-row sm:items-center sm:justify-between" aria-live="polite">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#624000]">
            {count === 0 ? "No workbooks chosen yet" : `${count} workbook${count === 1 ? "" : "s"}`}
          </p>
          <p className="font-display text-[2rem] leading-10 text-ink tabular-nums">
            £{total}
            {saving > 0 && <span className="ml-2 font-sans text-[15px] font-semibold text-petrol">you save £{saving}</span>}
          </p>
        </div>
        <p className="text-[14px] font-semibold text-[#624000]">£18 each · 2 for £34 · 3 for £48 · 4 for £60</p>
      </div>

      {/* Delivery */}
      <fieldset className="space-y-3">
        <legend className="mb-1 block text-[15px] font-semibold text-ink">Delivery</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "collection", label: "Free collection in Leeds", note: "We'll arrange a time with you." },
              { value: "post", label: "Post to me", note: "Postage charged at cost." },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-2xl border bg-white p-4",
                delivery === option.value ? "border-petrol ring-1 ring-petrol" : "border-line"
              )}
            >
              <input
                type="radio"
                name="delivery"
                value={option.value}
                checked={delivery === option.value}
                onChange={() => setDelivery(option.value)}
                className="mt-1 h-4 w-4 text-petrol focus:ring-petrol"
              />
              <span>
                <span className="block text-[15px] font-semibold text-ink">{option.label}</span>
                <span className="block text-[14px] text-ink-muted">{option.note}</span>
              </span>
            </label>
          ))}
        </div>
        {delivery === "post" && (
          <div className="space-y-1.5">
            <label htmlFor="address" className="block text-[15px] font-semibold text-ink">
              Postal address
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              autoComplete="street-address"
              className={inputClass}
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? "address-error" : undefined}
            />
            <FieldError id="address-error" message={errors.address} />
          </div>
        )}
      </fieldset>

      {/* Contact */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="fullName" className="block text-[15px] font-semibold text-ink">
            Parent/carer full name
          </label>
          <input id="fullName" name="fullName" autoComplete="name" required className={inputClass} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
          <FieldError id="fullName-error" message={errors.fullName} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-[15px] font-semibold text-ink">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          <FieldError id="email-error" message={errors.email} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-[15px] font-semibold text-ink">
            Phone number
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required className={inputClass} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {formError && (
        <p id="order-form-error" role="alert" className="rounded-2xl bg-destructive/10 px-5 py-4 text-[15px] font-medium text-destructive">
          {formError}
        </p>
      )}

      <div className="space-y-3">
        <Button type="submit" size="lg" className="group w-full gap-2.5" disabled={pending}>
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending your order
            </>
          ) : (
            <>
              <span>Send order request</span>
              <CrownDots />
            </>
          )}
        </Button>
        <p className="text-center text-[13px] leading-5 text-ink-muted">
          Nothing is charged now. We&rsquo;ll confirm your order{delivery === "post" ? ", postage" : ""} and how to pay by email.
        </p>
      </div>
    </form>
  );
}
