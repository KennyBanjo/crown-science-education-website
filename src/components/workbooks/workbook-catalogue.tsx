"use client";

import * as React from "react";
import Link from "next/link";
import { CoursePanel, PANEL_TONES, type CoursePanelData } from "@/components/workbooks/course-panel";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/components/motion/motion-kit";
import { cardHover } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface CatalogueCourse {
  slug: string;
  name: string;
  board: string;
  boardLine: string;
  group: string;
  summary: string;
  panel: CoursePanelData;
}

interface Section {
  group: string;
  eyebrow: string;
  title: string;
  note: string;
}

const SECTIONS: Section[] = [
  {
    group: "Science",
    eyebrow: "Science workbooks",
    title: "Science workbooks",
    note: "Every science workbook covers Foundation and Higher, with Higher-only content flagged.",
  },
  { group: "Maths", eyebrow: "Maths workbooks", title: "Maths workbooks", note: "Written for the tier your child is sitting." },
];

type Filter = { key: string; label: string; match: (c: CatalogueCourse) => boolean };

function SectionDots() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-[#EEB45B]" />
      <span className="h-2 w-2 -translate-y-0.5 rounded-full bg-[#EEB45B]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#EEB45B]" />
    </span>
  );
}

function CourseCard({ course, index }: { course: CatalogueCourse; index: number }) {
  return (
    <Link
      href={`/workbooks/${course.slug}`}
      className={cn(
        "group flex h-full flex-col justify-between gap-5 rounded-3xl border border-line bg-white p-5 hover:border-petrol/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        cardHover
      )}
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-2xl">
          <CoursePanel
            data={course.panel}
            tone={PANEL_TONES[index % PANEL_TONES.length]}
            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        </div>
        <div className="space-y-1.5 px-1">
          <p className="text-[13px] font-semibold leading-[18px] text-petrol">{course.boardLine}</p>
          <h3 className="font-sans text-[19px] font-semibold leading-[26px] text-ink">{course.name}</h3>
          <p className="text-[15px] leading-6 text-ink-muted">{course.summary}</p>
        </div>
      </div>
      <span className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-cream px-5 text-[15px] font-semibold text-ink transition-colors group-hover:border-marigold group-hover:bg-marigold">
        Choose topics
      </span>
    </Link>
  );
}

export function WorkbookCatalogue({ courses }: { courses: CatalogueCourse[] }) {
  const filters: Filter[] = React.useMemo(() => {
    const count = (fn: (c: CatalogueCourse) => boolean) => courses.filter(fn).length;
    const byGroup = (g: string) => (c: CatalogueCourse) => c.group === g;
    const byBoard = (b: string) => (c: CatalogueCourse) => c.board === b;
    return [
      { key: "all", label: `All courses (${courses.length})`, match: () => true },
      { key: "science", label: `Science (${count(byGroup("Science"))})`, match: byGroup("Science") },
      { key: "maths", label: `Maths (${count(byGroup("Maths"))})`, match: byGroup("Maths") },
      ...Array.from(new Set(courses.map((c) => c.board))).map((board) => ({
        key: board,
        label: board,
        match: byBoard(board),
      })),
    ];
  }, [courses]);

  const [active, setActive] = React.useState("all");
  const filter = filters.find((f) => f.key === active) ?? filters[0];
  const visible = courses.filter(filter.match);

  return (
    <>
      <div className="page-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line/60 pb-10 pt-8">
          <div role="group" aria-label="Filter courses" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={f.key === active}
                onClick={() => setActive(f.key)}
                className={cn(
                  "relative min-h-10 rounded-full border px-4 py-2 text-[13px] font-semibold leading-[18px] transition-colors duration-200",
                  f.key === active ? "border-transparent text-cream" : "border-line bg-white text-ink-muted hover:text-ink"
                )}
              >
                {f.key === active && (
                  <motion.span
                    layoutId="catalogue-filter-pill"
                    className="absolute inset-[-1px] rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
          <p className="text-[13px] font-medium text-ink-muted" aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? "course" : "courses"}
          </p>
        </div>
      </div>

      {SECTIONS.map((section) => {
        const inSection = visible.filter((c) => c.group === section.group);
        if (inSection.length === 0) return null;
        return (
          <section
            key={section.group}
            id={section.group.toLowerCase()}
            className="page-container scroll-mt-28 pb-16"
            aria-labelledby={`${section.group}-title`}
          >
            <div className="mb-8 space-y-2">
              <div className="flex items-center gap-2.5">
                <SectionDots />
                <p className="eyebrow">{section.eyebrow}</p>
              </div>
              <h2 id={`${section.group}-title`} className="text-ink">
                {section.title}
              </h2>
              <p className="text-[17px] leading-[27px] text-ink-muted">{section.note}</p>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {inSection.map((course, position) => (
                  <motion.li
                    key={course.slug}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE, delay: position * 0.05 } }}
                    exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                    transition={{ layout: { duration: 0.35, ease: EASE } }}
                  >
                    <CourseCard course={course} index={courses.filter((c) => c.group === section.group).indexOf(course)} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </section>
        );
      })}
    </>
  );
}
