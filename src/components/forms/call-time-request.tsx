"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { requestCallTime } from "@/app/consultation/actions";
import { Arrow } from "@/components/crown/arrow";
import { Button } from "@/components/ui/button";
import { Field, inputClass } from "@/components/workbooks/workbook-fields";

export function CallTimeRequest({ retry, onEdit }: { retry: () => void; onEdit: () => void }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    startTransition(async () => {
      try {
        const result = await requestCallTime(data);
        if (!result.success) return setError(result.error);
        setSent(true);
        panel.current?.focus();
      } catch {
        setError("We couldn’t confirm your request. Please try again.");
      }
    });
  }

  return (
    <div ref={panel} tabIndex={-1} className="bg-mist px-4 py-7 focus-visible:outline-banner sm:p-10 lg:p-8 xl:p-10">
      {sent ? (
        <div role="status" className="space-y-4">
          <h2 className="text-3xl">We’ve received your request</h2>
          <p className="text-lg">We’ll reply by email to agree a time. Your call isn’t booked yet.</p>
        </div>
      ) : (
        <>
          <h2 id="request-heading" className="text-[1.75rem] tracking-[-.02em] sm:text-4xl">Suggest a time</h2>
          <p className="mt-3 text-lg leading-normal" role="status">
            The calendar is taking longer than usual. Tell us when you’re free and we’ll agree a time by email.
          </p>
          <form aria-labelledby="request-heading" onSubmit={submit} onInput={onEdit} method="post" className="mt-6">
            <fieldset disabled={pending} className="min-w-0 space-y-4">
              <Field id="fullName" label="Your name" required autoComplete="name" maxLength={120} />
              <Field id="email" label="Email" required type="email" autoComplete="email" maxLength={254} />
              <input type="text" name="company" hidden tabIndex={-1} autoComplete="off" />
              <div className="space-y-1">
                <label htmlFor="times" className="block font-semibold">Which days and times work for you?</label>
                <textarea id="times" name="times" rows={3} required maxLength={500} className={inputClass} />
              </div>
              {error && <p role="alert" className="border-l-4 border-marigold bg-butter p-3">{error}</p>}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Button type="submit" size="lg" className="min-h-14 rounded-lg px-6 text-lg font-semibold">
                  {pending ? "Sending…" : "Request a call"} <Arrow />
                </Button>
                <button type="button" className="text-link" onClick={retry}>Retry calendar</button>
              </div>
            </fieldset>
          </form>
        </>
      )}
    </div>
  );
}
