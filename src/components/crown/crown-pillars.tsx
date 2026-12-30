"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { MethodExample } from "./diagnostic-example";

const pillars = [
  {
    label: "Diagnose",
    title: "Pinpoint the exact missing link",
    body: "For example, a Year 10 student losing marks on GCSE Physics calculations often has an unseen gap in ratio or rearranging equations from Key Stage 3. The diagnostic assessment finds it before teaching begins.",
  },
  {
    label: "Rebuild",
    title: "Rebuild core understanding calmly",
    body: "Instead of rushing past weak topics, we teach the underlying principle again, with guided pen-on-paper practice until it clicks.",
  },
  {
    label: "Master",
    title: "Master exam-board precision",
    body: "Every topic is paired with the mark-scheme language of your child’s exam board, so students learn how to turn understanding into full marks on six-mark and extended questions.",
  },
] as const;

export function CrownPillars() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = pillars.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="method" aria-labelledby={id} className="bg-banner pb-12 pt-7 text-white md:pb-16 md:pt-12 lg:pb-20 lg:pt-36">
      <div className="page-container grid items-start justify-between gap-y-8 md:grid-cols-[45%_49%]">
        <div className="space-y-4 text-lg lg:text-xl">
          <p className="text-xl font-semibold text-marigold">The Crown Method</p>
          <h2 id={id} className="home-heading">We don’t wait for <span className="whitespace-nowrap">Year 11</span> to find the gaps.</h2>
          <p>
            Some students need a plan. Some need structure at home. Some need
            accountability. Some need support long before their GCSEs.{" "}
            <strong className="font-bold text-marigold">We find out which, and act early.</strong>
          </p>
          <p>
            This is not casual tutoring. It is structured, exam-focused
            Science and Maths teaching with clear standards, and formal
            assessments every term.
          </p>
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 68 56" fill="none" stroke="currentColor"
            strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
            className="mx-auto mb-4 w-28 text-marigold lg:w-[136px]">
            <path d="M10 23L16 44H52L58 23L45 33L34 17L23 33ZM17 51Q34 48 51 51" />
            {[8, 34, 60].map((cx, index) => (
              <circle key={cx} cx={cx} cy={index === 1 ? 7 : 13} r="4.5"
                className={cn("motion-safe:transition-colors motion-safe:duration-300",
                  index <= active ? "fill-marigold" : "fill-banner")} />
            ))}
          </svg>
          <div role="tablist" aria-label="Three points of the Crown Method" className="grid grid-cols-3">
            {pillars.map(({ label }, index) => (
              <button key={label} type="button" role="tab"
                ref={(el) => { tabs.current[index] = el; }}
                id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
                aria-selected={index === active} tabIndex={index === active ? 0 : -1}
                onClick={() => setActive(index)} onKeyDown={(event) => onKeyDown(event, index)}
                className="min-h-11 border-b border-white/50 pb-3 font-display text-[clamp(1rem,4.8vw,1.25rem)] hover:border-marigold focus-visible:outline-white aria-selected:border-marigold aria-selected:shadow-[inset_0_-2px] aria-selected:shadow-marigold lg:text-[clamp(1.25rem,1.9vw,1.6875rem)] xl:aria-selected:text-marigold">
                {label}
              </button>
            ))}
          </div>
          {/* Keep all three panels in one grid cell so the tallest sets the height. */}
          <div className="mt-8 grid">
            {pillars.map(({ label, title, body }, index) => (
              <div key={label} role="tabpanel" id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`} tabIndex={0}
                className={cn("col-start-1 row-start-1 focus-visible:outline-white", index === active ? "motion-safe:animate-fade-in" : "invisible")}>
                <MethodExample stage={label} />
                <h3 className="mb-2 font-sans text-xl font-semibold text-marigold">{title}</h3>
                <p className="text-[17px] md:text-lg">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
