"use client";

import * as React from "react";
import Link from "next/link";
import { Arrow } from "@/components/crown/arrow";

export interface CatalogueCourse {
  slug: string;
  name: string;
  board: string;
  boardLine: string;
  group: string;
  summary: string;
  cover: React.ReactNode;
}

interface Section {
  group: string;
  title: string;
  note: string;
}

const SECTIONS: Section[] = [
  {
    group: "Science",
    title: "Science workbooks",
    note: "Every science workbook covers Foundation and Higher, with Higher-only content flagged.",
  },
  { group: "Maths", title: "Maths workbooks", note: "Written for the tier your child is sitting." },
];

type Filter = { key: string; label: string; match: (c: CatalogueCourse) => boolean };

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
    <div id="catalogue">
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-ink py-3">
        <div role="group" aria-label="Filter courses" className="flex flex-wrap gap-x-5 md:gap-x-8">
          {filters.map((f) => (
            <button key={f.key} type="button" aria-pressed={f.key === active}
              onClick={() => setActive(f.key)} className="filter-link">
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-[15px] text-ink-muted" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "course" : "courses"}
        </p>
      </div>
      {SECTIONS.map((section) => {
        const inSection = visible.filter((c) => c.group === section.group);
        if (!inSection.length) return null;
        return (
          <section key={section.group} id={section.group.toLowerCase()}
            className="chapter first-of-type:border-t-0 lg:grid-cols-[29%_67%]" aria-labelledby={section.group + "-title"}>
            <div>
              <h2 id={section.group + "-title"}>{section.title}</h2>
              <p className="mt-4 max-w-sm text-ink-muted">{section.note}</p>
            </div>
            <ul className="divide-y divide-line">
              {inSection.map((course) => (
                <li key={course.slug} className="first:-mt-5">
                  <Link href={"/workbooks/" + course.slug}
                    className="group flex items-center gap-3 py-5 sm:gap-5">
                    <div aria-hidden="true" className="w-[30%] max-w-[176px] shrink-0">
                      {course.cover}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-medium text-ink-muted">{course.boardLine}</p>
                      <h3 className="my-1 font-sans text-lg sm:text-xl font-medium group-hover:underline">{course.name}</h3>
                      <p className="text-[15px] text-ink-muted">{course.summary}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-3 font-medium">
                      <span className="sr-only xl:not-sr-only">Choose topics</span>
                      <Arrow className="transition-transform motion-safe:group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
