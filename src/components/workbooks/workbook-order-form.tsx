"use client";

import * as React from "react";
import { Check, Loader2 } from "lucide-react";
import { CrownDots } from "@/components/crown/crown-mark";
import { submitWorkbookOrder } from "@/app/workbooks/actions";
import { BUNDLE_PRICES, workbookTotal, type WorkbookCourse } from "@/lib/workbooks";
import { cn } from "@/lib/utils";

interface Props {
  course: WorkbookCourse;
  groups: { subject: string; topics: WorkbookCourse["topics"] }[];
}

const inputClass =
  "w-full rounded-xl border border-line bg-cream/40 px-4 py-2.5 text-[15px] leading-6 text-ink placeholder:text-ink-muted/60 focus:border-petrol focus:outline-none focus:ring-2 focus:ring-petrol/30";

const shortNumber = (n: string) => n.replace(/^[A-Za-z]+\s+/, "");

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-[13px] font-medium text-destructive">
      {message}
    </p>
  );
}

function SectionDots() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-[#EEB45B]" />
      <span className="h-2 w-2 -translate-y-0.5 rounded-full bg-[#EEB45B]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#EEB45B]" />
    </span>
  );
}

function Field({
  id,
  label,
  error,
  ...input
}: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-[13px] font-semibold leading-[18px] text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className={inputClass}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function WorkbookOrderForm({ course, groups }: Props) {
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [delivery, setDelivery] = React.useState<"collection" | "post">("collection");
  const [pending, startTransition] = React.useTransition();
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [done, setDone] = React.useState(false);
  const doneRef = React.useRef<HTMLDivElement>(null);

  const allIds = course.topics.map((t) => t.id);
  const count = selected.size;
  const total = workbookTotal(count);
  const saving = count * BUNDLE_PRICES[1] - total;
  const multiSubject = groups.length > 1;
  const allOn = count === allIds.length;
  const chosen = course.topics.filter((t) => selected.has(t.id));

  React.useEffect(() => {
    if (done) doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [done]);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const setMany = (ids: string[], on: boolean) =>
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
        return;
      }
      setErrors(result.fieldErrors ?? {});
      setFormError(result.error);
    });
  };

  if (done) {
    return (
      <div ref={doneRef} className="mx-auto max-w-2xl space-y-4 rounded-3xl bg-mist p-8 md:p-10" role="status">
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
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
      aria-describedby={formError ? "order-form-error" : undefined}
    >
      {/* Left: topics and the "not sure" box */}
      <div className="space-y-5 lg:col-span-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="flex items-center gap-2.5 font-display text-[28px] leading-9 text-ink md:text-[28px] md:leading-9">
            <SectionDots />
            Choose your topics
          </h2>
          <button
            type="button"
            onClick={() => setMany(allIds, !allOn)}
            className="min-h-11 shrink-0 rounded-full px-2 text-[13px] font-semibold text-petrol underline-offset-4 hover:underline"
          >
            {allOn ? "Clear all" : `Select all ${allIds.length}`}
          </button>
        </div>
        <fieldset className="space-y-5 [&>legend+*]:mt-0" aria-describedby={errors.topicIds ? "topics-error" : undefined}>
          <legend className="sr-only">Choose your topics</legend>

          {groups.map((group) => {
            const ids = group.topics.map((t) => t.id);
            const groupOn = ids.every((id) => selected.has(id));
            return (
              <div key={group.subject} className="space-y-3.5">
                {multiSubject && (
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <p className="text-[17px] font-semibold text-ink">{group.subject}</p>
                    <button
                      type="button"
                      onClick={() => setMany(ids, !groupOn)}
                      className="min-h-11 rounded-full px-2 text-[13px] font-semibold text-petrol underline-offset-4 hover:underline"
                    >
                      {groupOn ? `Clear ${group.subject}` : `Select all ${group.subject}`}
                    </button>
                  </div>
                )}
                <ul className="space-y-3.5">
                  {group.topics.map((topic) => {
                    const checked = selected.has(topic.id);
                    return (
                      <li key={topic.id}>
                        <label
                          className={cn(
                            "flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition-colors",
                            checked ? "border-petrol bg-mist/40" : "border-line bg-white hover:border-petrol/60"
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(topic.id)}
                            className="mt-1 h-5 w-5 shrink-0 rounded border-line text-petrol focus:ring-petrol"
                          />
                          <span className="min-w-0 flex-1 space-y-1.5">
                            <span className="flex flex-wrap items-center gap-2.5">
                              <span className="rounded-full bg-mist px-2.5 py-0.5 text-[13px] font-semibold leading-[18px] text-petrol tabular-nums">
                                {shortNumber(topic.number)}
                              </span>
                              <span className="text-[19px] font-semibold leading-[26px] text-ink">{topic.name}</span>
                              {topic.separateOnly && (
                                <span className="rounded-full bg-butter px-2.5 py-0.5 text-[12px] font-semibold text-[#624000]">
                                  Separate science only
                                </span>
                              )}
                            </span>
                            <span className="block text-[15px] leading-6 text-ink-muted">{topic.covers}</span>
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

        <div id="not-sure" className="scroll-mt-28 space-y-3 rounded-2xl bg-butter p-6">
          <label htmlFor="notSure" className="block text-[19px] font-semibold leading-[26px] text-ink">
            Not sure? Tell us your child&rsquo;s school and what they are struggling with
          </label>
          <p id="notSure-help" className="text-[15px] leading-6 text-ink-muted">
            We&rsquo;ll check the exam board and units with the school&rsquo;s name and suggest the right workbooks.
          </p>
          <textarea
            id="notSure"
            name="notSure"
            rows={3}
            maxLength={1000}
            className={cn(inputClass, "bg-white")}
            aria-invalid={!!errors.notSure}
            aria-describedby={errors.notSure ? "notSure-help notSure-error" : "notSure-help"}
          />
          <FieldError id="notSure-error" message={errors.notSure} />
        </div>
      </div>

      {/* Right: sticky order summary and details */}
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <div className="space-y-6 rounded-3xl border border-line bg-white p-6 md:p-7">
          <div className="space-y-2 rounded-2xl bg-ink-soft p-5 text-[#F4EFF2]" aria-live="polite">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[15px] text-ink-faint">
                {count === 0 ? "No workbooks chosen yet" : `${count} ${count === 1 ? "workbook" : "workbooks"} selected`}
              </p>
              <p className="font-display text-[38px] font-bold leading-[46px] text-marigold tabular-nums">£{total}</p>
            </div>
            <p className="text-[12px] text-ink-faint">
              £18 each · 2 for £34 · 3 for £48 · 4 for £60
              {saving > 0 && <span className="ml-1.5 font-semibold text-marigold">· you save £{saving}</span>}
            </p>
            {chosen.length > 0 && (
              <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Chosen topics">
                {chosen.map((topic) => (
                  <li key={topic.id} className="rounded-full bg-white/10 px-2.5 py-0.5 text-[12px]">
                    {multiSubject ? `${topic.subject} ` : ""}
                    {shortNumber(topic.number)} {topic.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <fieldset className="space-y-2.5">
            <legend className="mb-2.5 text-[13px] font-semibold text-ink">Delivery</legend>
            {(
              [
                { value: "collection", label: "Free collection in Leeds", note: "We'll arrange a time with you." },
                { value: "post", label: "Post to me", note: "Postage charged at cost." },
              ] as const
            ).map((option) => (
              <label
                key={option.value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5",
                  delivery === option.value ? "border-petrol bg-mist/40" : "border-line bg-cream/40"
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
                  <span className="block text-[12px] text-ink-muted">{option.note}</span>
                </span>
              </label>
            ))}
            {delivery === "post" && (
              <div className="space-y-1 pt-1">
                <label htmlFor="address" className="block text-[13px] font-semibold text-ink">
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

          <div className="space-y-3.5">
            <Field id="fullName" label="Parent/carer full name" autoComplete="name" required error={errors.fullName} />
            <Field id="email" label="Email" type="email" autoComplete="email" required error={errors.email} />
            <Field id="phone" label="Phone number" type="tel" autoComplete="tel" required error={errors.phone} />
            {/* Honeypot: hidden from people, filled in by bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
          </div>

          {formError && (
            <p id="order-form-error" role="alert" className="rounded-2xl bg-destructive/10 px-4 py-3.5 text-[15px] font-medium text-destructive">
              {formError}
            </p>
          )}

          <div className="space-y-3 pt-1">
            <button
              type="submit"
              disabled={pending}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-marigold px-7 py-3.5 text-[17px] font-semibold text-[#291800] transition-colors hover:bg-marigold-dim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
            >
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
            </button>
            <p className="text-center text-[12px] leading-5 text-ink-muted">
              Nothing is charged now. We&rsquo;ll confirm your order{delivery === "post" ? ", postage" : ""} and how to pay by email.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
