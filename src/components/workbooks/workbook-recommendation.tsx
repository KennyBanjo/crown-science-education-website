"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { submitWorkbookRecommendation } from "@/app/workbooks/actions";
import { Arrow } from "@/components/crown/arrow";
import { CrownMark } from "@/components/crown/crown-mark";
import { Button } from "@/components/ui/button";
import { crown } from "@/lib/constants";
import { Field, FieldError, inputClass } from "./workbook-fields";

export function WorkbookRecommendation({ courseSlug }: { courseSlug?: string }) {
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fallback, setFallback] = useState<"draft" | "retry" | null>(null);
  const [sent, setSent] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent && confirmation.current) {
      confirmation.current.focus({ preventScroll: true });
      confirmation.current.scrollIntoView({ block: "center" });
    }
  }, [sent]);

  function openEmailDraft(form: HTMLFormElement) {
    const data = new FormData(form);
    const body = [
      "Please could you recommend a workbook?",
      String(data.get("difficulty")),
      data.get("school") && `School: ${data.get("school")}`,
      courseSlug && `Course viewed: ${crown.siteUrl}/workbooks/${courseSlug}`,
      `Parent or carer: ${data.get("fullName")}`,
      `Reply to: ${data.get("email")}`,
    ].filter(Boolean).join("\r\n\r\n");
    window.location.href = `mailto:${crown.email}?subject=Workbook%20recommendation&body=${encodeURIComponent(body)}`;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "");
    setErrors({});
    setFallback(null);
    startTransition(async () => {
      try {
        const result = await submitWorkbookRecommendation({
          courseSlug,
          fullName: value("fullName"),
          email: value("email"),
          school: value("school"),
          difficulty: value("difficulty"),
          company: value("company"),
        });
        if (result.success) {
          setSent(true);
        } else if (result.fieldErrors) {
          setErrors(result.fieldErrors);
          const first = form.elements.namedItem(Object.keys(result.fieldErrors)[0]);
          if (first instanceof HTMLElement) first.focus();
        } else {
          setFallback(result.emailUnavailable ? "draft" : "retry");
        }
      } catch {
        setFallback("retry");
      }
    });
  }

  return (
    <section id="not-sure" aria-labelledby="recommendation-title" tabIndex={-1}
      className="chapter max-sm:gap-4 max-sm:py-6 focus:outline-none">
      <div className="space-y-3 lg:space-y-4">
        <CrownMark className="w-9 text-marigold" />
        <h2 id="recommendation-title">Not sure which workbook to choose?</h2>
        <p className="max-w-md sm:text-lg">
          We’ll email you a recommendation. Your child’s school helps us check their exam board.
        </p>
      </div>
      {sent ? (
        <div ref={confirmation} role="status" tabIndex={-1} className="space-y-3 border-l-4 border-marigold bg-mist p-6">
          <h3>Thank you for your enquiry.</h3>
          <p>We’ve received your request and will email our recommendation. You haven’t placed an order.</p>
        </div>
      ) : (
        <form method="post" onSubmit={submit} aria-label="Workbook recommendation" className="space-y-4 sm:space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <Field id="advice-name" name="fullName" label="Parent or carer’s name" autoComplete="name"
              required maxLength={120} error={errors.fullName} />
            <Field id="advice-email" name="email" label="Email" type="email" autoComplete="email"
              required maxLength={254} error={errors.email} />
          </div>
          <Field id="advice-school" name="school" label="Child’s school (optional)" maxLength={160} error={errors.school} />
          <div className="space-y-1">
            <label htmlFor="difficulty" className="block font-semibold">What is your child finding difficult?</label>
            <p id="difficulty-hint" className="pb-1 text-[15px] text-ink-muted">
              Include the subject and topic. No child’s name needed.
            </p>
            <textarea id="difficulty" name="difficulty" rows={3} required maxLength={1000} className={inputClass}
              aria-invalid={!!errors.difficulty}
              aria-describedby={errors.difficulty ? "difficulty-hint difficulty-error" : "difficulty-hint"} />
            <FieldError id="difficulty-error" message={errors.difficulty} />
          </div>
          <input type="text" name="company" hidden tabIndex={-1} autoComplete="off" />
          {fallback && (
            <div role="alert" className="break-words border-l-4 border-marigold bg-butter px-4 py-3">
              <p>
                {fallback === "draft" ? "One more step. " : "We couldn’t send your request online. "}
                Open the draft in your email app and send it to {crown.email}.
              </p>
              <button type="button" className="text-link" onClick={(event) => {
                const form = event.currentTarget.form;
                if (form?.reportValidity()) openEmailDraft(form);
              }}>
                Open email draft <Arrow />
              </button>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {fallback !== "draft" && (
              <Button size="lg" type="submit" disabled={pending} className="w-full sm:w-auto">
                {pending ? "Sending request…" : "Request a recommendation"} <Arrow />
              </Button>
            )}
            {!courseSlug && <Link href="/consultation" className="text-link">Book a free call <Arrow /></Link>}
          </div>
        </form>
      )}
    </section>
  );
}
