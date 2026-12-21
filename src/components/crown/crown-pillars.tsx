"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { CROWN_DOTS, CROWN_PATH } from "./crown-mark";
import { WaveDivider } from "./wave-divider";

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
];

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
    <section id="method" aria-labelledby={id} className="relative bg-ink py-10 text-cream md:py-14">
      <WaveDivider />
      <div className="page-container grid items-center justify-between gap-y-8 lg:grid-cols-[42%_51%]">
        <div className="space-y-4 text-[17px] md:text-lg">
          <p className="text-base font-semibold text-marigold">The Crown Method</p>
          <h2 id={id}>We don’t wait for <span className="whitespace-nowrap">Year 11</span> to find the gaps.</h2>
          <p>
            Some students need a plan. Some need structure at home. Some need
            accountability. Some need support long before their GCSEs.{" "}
            <strong className="font-semibold text-marigold">We find out which, and act early.</strong>
          </p>
          <p>
            This is not casual tutoring. It is structured, exam-focused
            Science and Maths teaching with clear standards, and formal
            assessments every term.
          </p>
        </div>
        <div>
          <svg aria-hidden="true" viewBox="-1 -4 66 50" fill="none"
            className="mx-auto mb-5 w-20 text-marigold sm:w-24 lg:w-28">
            <path d={CROWN_PATH} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 42.5C24 41 40 41 52 42.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            {CROWN_DOTS.map((dot, index) => (
              <circle key={dot.cx} cx={dot.cx} cy={dot.cy} r="3" stroke="currentColor" strokeWidth="1.4"
                className={cn(
                  "origin-center [transform-box:fill-box] motion-safe:transition-transform motion-safe:duration-200",
                  active === index ? "scale-125 fill-marigold" : "fill-ink"
                )} />
            ))}
          </svg>
          <div role="tablist" aria-label="Three points of the Crown Method" className="grid grid-cols-3">
            {pillars.map(({ label }, index) => (
              <button key={label} type="button" role="tab"
                ref={(el) => { tabs.current[index] = el; }}
                id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
                aria-selected={index === active} tabIndex={index === active ? 0 : -1}
                onClick={() => setActive(index)} onKeyDown={(event) => onKeyDown(event, index)}
                className="min-h-11 border-b border-cream/30 pb-3 font-display text-[clamp(1rem,4.6vw,1.5rem)] hover:text-marigold focus-visible:outline-marigold aria-selected:border-marigold aria-selected:text-marigold aria-selected:shadow-[inset_0_-2px_currentColor]">
                {label}
              </button>
            ))}
          </div>
          {/* Keep all three panels in one grid cell so the tallest sets the height. */}
          <div className="mt-6 grid">
            {pillars.map(({ label, title, body }, index) => (
              <div key={label} role="tabpanel" id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`} tabIndex={0}
                className={cn("col-start-1 row-start-1 focus-visible:outline-marigold", index !== active && "invisible")}>
                <h3 className="mb-2 font-sans text-lg font-semibold text-marigold md:text-xl">{title}</h3>
                <p className="text-[17px] md:text-lg">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
