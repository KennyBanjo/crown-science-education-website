"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { panelMotion } from "@/components/motion/motion-kit";
import { cn } from "@/lib/utils";

interface StageGroup {
  title: string;
  items: string[];
}

interface Stage {
  label: string;
  heading: string;
  badge: string;
  intro: string;
  groups: StageGroup[];
}

const stages: Stage[] = [
  {
    label: "KS3 (Y7–9)",
    heading: "Key Stage 3 Science (Years 7–9)",
    badge: "Science foundations",
    intro:
      "We focus on scientific literacy, curiosity and core concepts. Pupils learn how to explain ideas clearly, using accurate terminology and structured reasoning.",
    groups: [{ title: "Science", items: ["Biology", "Chemistry", "Physics"] }],
  },
  {
    label: "GCSE (Y10–11)",
    heading: "GCSE Science and Maths (Years 10–11)",
    badge: "AQA · Pearson Edexcel · OCR",
    intro:
      "Specification coverage, exam technique and extended responses, with revision habits that stay steady through the exam season.",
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
    heading: "IGCSE Science and Maths",
    badge: "Pearson Edexcel",
    intro:
      "Specification coverage, exam technique and extended responses for the Pearson Edexcel International GCSE.",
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
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl space-y-3">
          <p className="eyebrow">Courses and exam boards</p>
          <h2 id="subjects-title" className="text-ink">
            Subjects and exam boards, by stage.
          </h2>
        </div>
        <div
          role="tablist"
          aria-label="Curriculum stages"
          className="inline-flex flex-wrap gap-1.5 self-start rounded-full border border-line/80 bg-white p-1.5 md:self-auto"
        >
          {stages.map((item, index) => {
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
                  "relative min-h-10 rounded-full px-4 py-2 text-[13px] font-semibold leading-[18px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected ? "text-white" : "text-ink-muted hover:text-petrol"
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={`${baseId}-pill`}
                    className="absolute inset-0 rounded-full bg-petrol"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="overflow-hidden rounded-3xl border border-line/70 bg-white p-7 shadow-sm md:p-10"
      >
        <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} className="space-y-8" {...panelMotion}>
        <div className="flex flex-col justify-between gap-3 border-b border-line/50 pb-5 sm:flex-row sm:items-center">
          <h3 className="font-sans text-[22px] font-semibold leading-[30px] text-ink">{stage.heading}</h3>
          <span className="self-start rounded-full bg-mist px-3.5 py-1 text-[13px] font-semibold leading-[18px] text-petrol sm:self-auto">
            {stage.badge}
          </span>
        </div>
        <p className="max-w-3xl text-[17px] leading-[27px] text-ink-muted">{stage.intro}</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {stage.groups.map((group, index) => (
            <div key={group.title} className="space-y-4">
              <p className={cn("text-[17px] font-semibold", index === 0 ? "text-petrol" : "text-[#7D5700]")}>
                {group.title}
              </p>
              <ul className="space-y-3 text-[15px] leading-6 text-ink">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className={cn("mt-0.5 h-[18px] w-[18px] shrink-0", index === 0 ? "text-petrol" : "text-[#7D5700]")}
                      aria-hidden="true"
                    />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-6 text-ink-muted">All taught live online across the UK.</p>
        </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
