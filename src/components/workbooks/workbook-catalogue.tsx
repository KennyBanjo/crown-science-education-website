"use client";

import * as React from "react";
import Link from "next/link";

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
    <section id="catalogue" aria-label="Workbook catalogue" className="page-container pb-14 pt-28 md:pb-24 md:pt-[136px]">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div role="group" aria-label="Filter courses" className="flex flex-wrap gap-2.5">
          {filters.map((f) => (
            <button key={f.key} type="button" aria-pressed={f.key === active}
              onClick={() => setActive(f.key)} className="choice-button px-4 text-base min-[370px]:px-[18px] min-[370px]:py-2.5 min-[370px]:text-[17px]">
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-lg font-semibold" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "course" : "courses"}
        </p>
      </div>
      {SECTIONS.map((section) => {
        const inSection = visible.filter((c) => c.group === section.group);
        if (!inSection.length) return null;
        return (
          <section key={section.group} id={section.group.toLowerCase()}
            className="mt-12 md:mt-[72px]" aria-labelledby={section.group + "-title"}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-2">
              <h2 id={section.group + "-title"} className="home-heading">{section.title}</h2>
              <p className="max-w-[460px] text-lg leading-normal">{section.note}</p>
            </div>
            <ul className="mt-8 grid gap-x-7 gap-y-6 md:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:gap-y-11">
              {inSection.map((course) => (
                <li key={course.slug}>
                  <Link href={"/workbooks/" + course.slug}
                    className="group grid grid-cols-[min(36%,124px)_1fr] items-start gap-4 md:block">
                    <div aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
                      {course.cover}
                    </div>
                    <div className="min-w-0 md:mt-4">
                      <p className="font-semibold leading-normal text-banner">{course.boardLine}</p>
                      <h3 className="mb-1 mt-0.5 font-sans text-[19px] font-semibold leading-[1.3] md:text-[21px]">{course.name}</h3>
                      <p className="leading-normal">{course.summary}</p>
                      <span className="mt-2 inline-block text-lg font-semibold underline underline-offset-[5px] group-hover:text-banner group-hover:decoration-2">
                        Choose topics
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
