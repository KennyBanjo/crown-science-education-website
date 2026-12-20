"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { panelMotion } from "@/components/motion/motion-kit";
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

/** The Crown method panel for the charcoal band. `children` renders under a divider. */
export function CrownPillars({ children }: { children?: React.ReactNode }) {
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
    <div className="space-y-6 rounded-3xl border border-line/20 bg-ink/40 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-9 w-12 shrink-0 text-marigold"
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
                className={cn(
                  "transition-all duration-300 motion-reduce:transition-none",
                  index === active ? "fill-marigold" : "fill-ink-faint"
                )}
              />
            ))}
          </svg>
          <p className="text-[13px] font-medium leading-[18px] text-ink-faint">
            Three points of the Crown method
          </p>
        </div>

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
                    "relative min-h-11 rounded-full border px-4 py-2 text-[13px] font-semibold leading-[18px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold focus-visible:ring-offset-2 focus-visible:ring-offset-ink-soft",
                    selected
                      ? "border-transparent text-ink"
                      : "border-line/30 bg-ink-soft text-cream hover:bg-ink"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${baseId}-pill`}
                      className="absolute inset-[-1px] rounded-full bg-marigold"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {index + 1}. {item.label}
                  </span>
                </button>
              );
            })}
          </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="min-h-[156px] overflow-hidden rounded-2xl border border-line/20 bg-ink-soft p-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} className="space-y-2" {...panelMotion}>
            <p className="text-[19px] font-semibold leading-[26px] text-marigold">{pillar.title}</p>
            <p className="text-[15px] leading-6 text-ink-faint">{pillar.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {children && <div className="border-t border-line/20 pt-5">{children}</div>}
    </div>
  );
}
