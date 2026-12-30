"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { submitWorkbookOrder, submitWorkbookRecommendation } from "@/app/workbooks/actions";
import { Arrow } from "@/components/crown/arrow";
import { Button } from "@/components/ui/button";
import { maxQuantity, orderTotal, pounds, printPrices, products, topicQuantities, type TopicChoice, type Quantities } from "@/lib/workbooks/pricing";
import { Field, FieldError, inputClass } from "./workbook-fields";
import { WorkbookRecommendation } from "./workbook-recommendation";

interface CourseSelection {
  slug: string;
  choices: TopicChoice[];
  setLocked: (locked: boolean) => void;
  clear: () => void;
}

export function WorkbookOrderForm({ course, children }: { course?: CourseSelection; children?: ReactNode }) {
  const [asking, setAsking] = useState(false);
  const [quickCounts, setCounts] = useState<Quantities>({ lessons: 0, units: 0, printed: 0 });
  const counts = course ? topicQuantities(course.choices) : quickCounts;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();
  const [sent, setSent] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);
  const total = orderTotal(counts);

  // Open the enquiry form for direct links as well as on-page navigation.
  useEffect(() => {
    if (window.location.hash === "#not-sure") setAsking(true);
  }, []);

  useEffect(() => {
    if (sent) {
      confirmation.current?.focus({ preventScroll: true });
      confirmation.current?.scrollIntoView({ block: "center" });
    }
  }, [sent]);

  function showForm(enquiry: boolean) {
    if (pending) return;
    setAsking(enquiry);
    setErrors({});
  }

  function adjust(key: keyof Quantities, delta: number) {
    setCounts((current) => ({ ...current, [key]: current[key] + delta }));
    setErrors((current) => ({ ...current, quantities: "" }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "");
    const contact = { fullName: value("fullName"), email: value("email"), company: value("company") };
    if (course && !asking && !course.choices.length) {
      setErrors({ quantities: "Choose at least one topic to order." });
      return;
    }
    course?.setLocked(true);
    setErrors({});
    startTransition(async () => {
      let accepted = false;
      try {
        const result = asking
          ? await submitWorkbookRecommendation({ ...contact, courseSlug: course?.slug, school: value("school"), difficulty: value("difficulty") })
          : await submitWorkbookOrder({
            ...contact, ...counts, details: value("details"), address: value("address"),
            selection: course && { slug: course.slug, choices: course.choices },
          });
        if (result.success) {
          accepted = true;
          setSent(true);
        } else if (result.fieldErrors) {
          setErrors(result.fieldErrors);
          const key = Object.keys(result.fieldErrors)[0];
          const first = form.elements.namedItem(key === "quantities" ? "lessons" : key);
          if (first instanceof HTMLElement) first.focus();
        } else {
          setErrors({ form: result.error });
        }
      } catch {
        setErrors({ form: "We couldn’t confirm your request. Please try again." });
      } finally {
        if (!accepted) course?.setLocked(false);
      }
    });
  }

  if (sent) return (
    <div id="order" ref={confirmation} tabIndex={-1} role="status" className="space-y-3 border-l-4 border-marigold bg-mist p-6">
      <h3>{asking ? "Thank you for your enquiry." : "We’ve received your order request."}</h3>
      <p>{asking ? "We’ll reply by email. You haven’t placed an order."
        : `We’ll email you to confirm your order of ${pounds(total)}${counts.printed ? " plus postage at cost" : ""} and explain how to pay. Nothing has been charged.`}</p>
      <button type="button" className="text-link" onClick={() => {
        course?.setLocked(false);
        if (!asking) course?.clear();
        setAsking(false);
        setCounts({ lessons: 0, units: 0, printed: 0 });
        setSent(false);
      }}>Start another request <Arrow /></button>
    </div>
  );

  return (
    <form method="post" onSubmit={submit} aria-label="Booklets and lessons" className="min-w-0 space-y-5">
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {["Place an order", "Ask a question"].map((label, i) => {
          const enquiry = i === 1;
          // Section links focus the wrapper. Tabbing to the button should not change modes.
          const anchor = enquiry ? "not-sure" : "order";
          return (
            <div key={label} id={anchor} tabIndex={-1} className={course ? "!scroll-mt-36" : undefined}
              onFocus={(event) => {
                if (event.target === event.currentTarget) showForm(enquiry);
              }}>
              <button type="button" disabled={pending} aria-pressed={asking === enquiry}
                className="choice-button text-[15px] sm:text-base xl:text-lg" onClick={() => showForm(enquiry)}>
                {label}
              </button>
            </div>
          );
        })}
      </div>
      <fieldset hidden={asking} disabled={asking || pending} className="panel-enter min-w-0 space-y-4">
        <legend className="sr-only">{course ? "Chosen topics and formats" : "Quantities"}</legend>
        {course ? children : (
          <div className="divide-y divide-logo-teal/75 lg:text-lg">
            {products.map(({ key, name, price, detail }) => (
              <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-4 first:pt-0" key={key}>
                <div>
                  <label htmlFor={key} className="font-bold lg:text-xl">{name}</label>
                  <span className="block font-bold tabular-nums min-[370px]:ml-2 min-[370px]:inline lg:text-xl">{pounds(price)}</span>
                </div>
                <div className="quantity flex items-center overflow-hidden rounded-lg border-2 border-ink bg-white sm:row-span-2">
                  <button type="button" aria-label={`Remove ${name}`} disabled={counts[key] === 0}
                    className="min-h-11 min-w-11 text-xl hover:bg-mist focus-visible:-outline-offset-4 disabled:text-ink-muted"
                    onClick={() => adjust(key, -1)}>−</button>
                  <input id={key} name={key} readOnly value={counts[key]} aria-describedby={key + "-detail" + (errors.quantities ? " count-error" : "")}
                    className="w-7 border-none bg-transparent p-0 text-center tabular-nums" />
                  <button type="button" aria-label={`Add ${name}`} disabled={counts[key] === maxQuantity}
                    className="min-h-11 min-w-11 text-xl hover:bg-mist focus-visible:-outline-offset-4 disabled:text-ink-muted"
                    onClick={() => adjust(key, 1)}>+</button>
                </div>
                <p id={key + "-detail"} className="col-span-2 text-base leading-normal sm:col-span-1 lg:text-lg">{detail}</p>
              </div>
            ))}
          </div>
        )}
        <p className="text-[15px] text-ink-muted">
          Printed booklets · {printPrices.slice(1).map((p, i) => `${i + 1} for ${pounds(p)}`).join(" · ")} plus postage at cost.
        </p>
        <FieldError id="count-error" message={course?.choices.length ? undefined : errors.quantities} />
        <div className="space-y-1">
          <label htmlFor="details" className="block font-semibold">
            {course ? counts.lessons ? "Which part of the topic should each lesson cover?" : "Order note (optional)" : "Which lessons or units do you need?"}
          </label>
          {!course && <p id="details-hint" className="text-[15px] text-ink-muted">Include the subject, topic and exam board if you know it.</p>}
          <textarea id="details" name="details" required={!course || counts.lessons > 0} rows={course ? 2 : 3} maxLength={1000} className={inputClass}
            aria-invalid={!!errors.details} aria-describedby={errors.details ? "details-error" : course ? undefined : "details-hint"} />
          <FieldError id="details-error" message={errors.details} />
        </div>
        {counts.printed > 0 && (
          <Field id="address" label="Postal address including postcode" required autoComplete="street-address"
            minLength={10} maxLength={500} error={errors.address} />
        )}
      </fieldset>
      <fieldset hidden={!asking} disabled={!asking || pending} className="panel-enter min-w-0 space-y-4">
        <WorkbookRecommendation errors={errors} />
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="fullName" label="Your name" required autoComplete="name" maxLength={120} error={errors.fullName} />
        <Field id="email" label="Email" required type="email" autoComplete="email" maxLength={254} error={errors.email} />
      </div>
      <input type="text" name="company" hidden tabIndex={-1} autoComplete="off" />
      {!asking && (
        <p aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-1 border-t border-line pt-4">
          <strong key={total} className="panel-enter text-xl font-bold tabular-nums lg:text-2xl">Total {pounds(total)}{counts.printed > 0 && " plus postage"}</strong>
          <span className="text-[15px] text-ink-muted">Pay after confirmation.</span>
        </p>
      )}
      {errors.form && <p role="alert" className="border-l-4 border-marigold bg-butter px-4 py-3">{errors.form}</p>}
      <Button type="submit" size="lg" disabled={pending} className="min-h-14 w-full rounded-lg px-6 text-lg font-semibold sm:w-auto">
        {pending ? "Sending…" : asking ? "Send question" : "Send order request"} <Arrow />
      </Button>
    </form>
  );
}
