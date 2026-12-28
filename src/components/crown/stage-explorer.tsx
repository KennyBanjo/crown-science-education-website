"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { panelMotion } from "@/components/motion/motion-kit";
import { SectionLink } from "@/components/layout/section-link";
import { Arrow } from "./arrow";

const accelerator = { name: "Progress Accelerator", href: "#accelerator", detail: "One-to-one Science and Maths taught to your child’s exam board." };
const structure = { name: "Structure", href: "#structure", detail: "Recorded Science and Maths videos for independent study." };

const stages = [
  {
    label: "Years 7–8",
    programmes: [
      { name: "Foundations", href: "#foundations", detail: "Join the Year 7 waiting list or ask about Year 8 bridging videos and help preparing for school exams." },
    ],
  },
  {
    label: "Year 9",
    programmes: [accelerator, structure],
  },
  {
    label: "Years 10–11",
    programmes: [
      accelerator, structure,
      { name: "Exam Masterclasses", href: "#masterclasses", detail: "Live holiday revision for both years, with night-before exam sessions for Year 11." },
    ],
  },
];

/** Show the programmes available in each school year. */
export function StageExplorer() {
  const [active, setActive] = React.useState(2);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = React.useId();

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % stages.length;
    if (event.key === "ArrowLeft") next = (index - 1 + stages.length) % stages.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = stages.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const stage = stages[active];

  return (
    <div>
      <div role="tablist" aria-label="School year" className="flex justify-between gap-1 sm:justify-start sm:gap-6 border-b border-line">
        {stages.map((item, index) => (
          <button key={item.label} type="button" role="tab" id={`${baseId}-tab-${index}`}
            ref={(el) => { tabRefs.current[index] = el; }}
            aria-selected={index === active} aria-controls={`${baseId}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={(event) => onKeyDown(event, index)}
            className="filter-link text-base aria-selected:border-ink aria-selected:text-ink">
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${baseId}-panel`} tabIndex={0} aria-labelledby={`${baseId}-tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} {...panelMotion} className="pt-6">
            {stage.programmes.map(({ name, href, detail }) => (
              <div key={name} className="border-b border-line pb-4 last:border-b-0">
                <SectionLink className="text-link text-lg" href={href}>{name} <Arrow className="-rotate-90" /></SectionLink>
                <p>{detail}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
