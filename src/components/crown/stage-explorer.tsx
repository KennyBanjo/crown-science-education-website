"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { panelMotion } from "@/components/motion/motion-kit";
import { SectionLink } from "@/components/layout/section-link";

const accelerator = { name: "Progress Accelerator", href: "/one-to-one", detail: "One teacher who knows your child, in Science, Maths or both." };
const independent = { name: "Independent Study Programme", href: "/independent-study", detail: "Your child works independently. We keep them on track." };

const stages = [
  {
    label: "Years 7–8",
    programmes: [
      { name: "Foundations", href: "/masterclasses#foundations", detail: "We will advise you on what suits your child." },
    ],
  },
  {
    label: "Year 9",
    programmes: [independent, accelerator],
  },
  {
    label: "Years 10–11",
    programmes: [
      independent, accelerator,
      { name: "Exam Masterclasses", href: "/masterclasses", detail: "Live exam preparation in the holidays." },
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
      <div role="tablist" aria-label="School year" className="flex flex-wrap gap-1.5 lg:gap-3">
        {stages.map((item, index) => (
          <button key={item.label} type="button" role="tab" id={`${baseId}-tab-${index}`}
            ref={(el) => { tabRefs.current[index] = el; }}
            aria-selected={index === active} aria-controls={`${baseId}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={(event) => onKeyDown(event, index)}
            className="choice-button text-[15px] sm:max-lg:px-2 lg:text-lg">
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${baseId}-panel`} tabIndex={0} aria-labelledby={`${baseId}-tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} {...panelMotion} className="space-y-5 pt-7">
            {stage.programmes.map(({ name, href, detail }) => (
              <div key={name}>
                <SectionLink className="text-link text-xl font-bold lg:text-2xl" href={href}>{name}</SectionLink>
                <p className="text-[17px] lg:text-lg">{detail}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
