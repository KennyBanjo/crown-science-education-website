"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { panelMotion } from "@/components/motion/motion-kit";

interface StageGroup {
  title: string;
  items: string[];
}

interface Stage {
  label: string;
  intro: string;
  groups: StageGroup[];
}

const stages: Stage[] = [
  {
    label: "Years 7–9",
    intro:
      "We focus on scientific literacy, curiosity and core concepts. Pupils learn how to explain ideas clearly, using accurate terminology and structured reasoning.",
    groups: [{ title: "Science", items: ["Biology", "Chemistry", "Physics"] }],
  },
  {
    label: "GCSE",
    intro:
      "In Years 10 and 11 we work through the syllabus, practise longer answers and revisit topics in short, regular revision sessions.",
    groups: [
      {
        title: "Science",
        items: ["GCSE Triple Science (AQA)", "GCSE Combined Science Trilogy (AQA)"],
      },
      { title: "Maths", items: ["GCSE Maths (Pearson Edexcel and OCR)"] },
    ],
  },
  {
    label: "IGCSE",
    intro:
      "We use Pearson Edexcel International GCSE questions to practise calculations, extended answers and exam technique.",
    groups: [
      { title: "Science", items: ["IGCSE Science, Single and Double Award (Pearson Edexcel)"] },
      { title: "Maths", items: ["IGCSE Maths (Pearson Edexcel)"] },
    ],
  },
];

/** Segmented switcher showing the courses taught at each stage. Opens on GCSE. */
export function StageExplorer() {
  const [active, setActive] = React.useState(1);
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
      <div role="tablist" aria-label="Curriculum stages" className="flex gap-6 border-b border-line">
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
            <p className="mb-5 text-lg">{stage.intro}</p>
            {stage.groups.map((group) => (
              <div key={group.title} className="grid grid-cols-[5rem_1fr] gap-3 border-t border-line py-4 md:grid-cols-[8rem_1fr]">
                <p className="font-semibold">{group.title}</p>
                <ul className="space-y-1">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
