"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { CROWN_DOTS, CROWN_PATH } from "./crown-mark";

const pillars = [
  {
    label: "Diagnose",
    working: "12 = 2 × a",
    body: "I’d go back to this line. The pupil has set up the equation correctly. The mistake comes in the next step of their first attempt, when they multiply by two again to get 24.",
  },
  {
    label: "Rebuild",
    working: "a = 12 ÷ 2 = 6 m/s²",
    body: "I’d ask them to read the second line aloud. “Two lots of what make twelve?” Once they can tell me it’s six, we can put the division back into symbols.",
  },
  {
    label: "Master",
    working: "2 × 6 = 12",
    body: "I’d ask them to put six back into the original equation and check the answer. Then I’d give them a different equation to see if they can do it without a prompt.",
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
    <section id="method" aria-labelledby={id} className="bg-ink py-10 text-cream md:py-14">
      <div className="page-container grid items-center justify-between gap-y-6 lg:grid-cols-[37%_58%]">
        <div className="flex items-center gap-3 sm:gap-5 lg:flex-col lg:items-start">
          <svg aria-hidden="true" viewBox="-1 -4 66 50" fill="none"
            className="-ml-1 w-16 shrink-0 text-marigold sm:w-20 lg:w-28">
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
          <h2 id={id} className="text-[clamp(1.5rem,6.8vw,2.5rem)] lg:text-[clamp(2rem,3.1vw,2.8rem)]">
            The Crown Method
          </h2>
        </div>
        <div>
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
            {pillars.map(({ label, working, body }, index) => (
              <div key={label} role="tabpanel" id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`} tabIndex={0}
                className={cn("col-start-1 row-start-1 focus-visible:outline-marigold", index !== active && "invisible")}>
                <p className="text-[17px] md:text-lg">{body}</p>
                <p className="mt-4 font-display text-xl italic text-marigold md:text-2xl">{working}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
