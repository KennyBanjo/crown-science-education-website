"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CROWN_DOTS, CROWN_PATH } from "./crown-mark";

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
  const [active, setActive] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = React.useId();

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % pillars.length;
    if (event.key === "ArrowLeft") next = (index - 1 + pillars.length) % pillars.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = pillars.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const pillar = pillars[active];

  return (
    <div className="mb-8 rounded-3xl border border-line bg-white p-6 md:p-8">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="flex flex-col items-center gap-3 lg:col-span-4 lg:items-start">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-20 text-[#EEB45B]"
          >
            <path
              d={CROWN_PATH}
              stroke="currentColor"
              strokeWidth={2.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 42.5C24 41 40 41 52 42.5"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            {CROWN_DOTS.map((dot, index) => (
              <circle
                key={dot.cx}
                cx={dot.cx}
                cy={dot.cy}
                r={index === active ? 4 : 3.2}
                fill={index === active ? "#EEB45B" : "#D5D0C5"}
                className="transition-all duration-300 motion-reduce:transition-none"
              />
            ))}
          </svg>
          <p className="text-center text-[13px] font-medium leading-[18px] text-ink-muted lg:text-left">
            Three points of the Crown method
          </p>
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div role="tablist" aria-label="Three points of the Crown method" className="flex flex-wrap gap-2">
            {pillars.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.label}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={cn(
                    "min-h-11 rounded-full px-4 py-2 text-[13px] font-semibold leading-[18px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    selected
                      ? "bg-marigold text-[#291800]"
                      : "border border-line bg-cream text-ink-muted hover:text-ink"
                  )}
                >
                  {index + 1}. {item.label}
                </button>
              );
            })}
          </div>
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            className="rounded-2xl border border-line bg-cream p-5"
          >
            <p className="mb-1 text-[19px] font-semibold leading-[26px] text-ink">{pillar.title}</p>
            <p className="text-[15px] leading-6 text-ink-muted">{pillar.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
