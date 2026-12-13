import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownMark } from "@/components/crown/crown-mark";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { WORKBOOK_DETAILS, workbookCourses, type WorkbookCourse } from "@/lib/workbooks";

export const metadata: Metadata = {
  title: "Crown Topic Workbooks | Crown Science Education",
  description:
    "Teacher-written GCSE and IGCSE Science and Maths topic workbooks. 40 pages, full-colour A4, exam-style questions with full answers. £18 each, or 4 for £60.",
};

const sections: { group: string; title: string; note: string }[] = [
  {
    group: "Science",
    title: "Science workbooks",
    note: "Every science workbook covers Foundation and Higher, with Higher-only content flagged.",
  },
  { group: "Maths", title: "Maths workbooks", note: "Written for the tier your child is sitting." },
];

function CourseCard({ course }: { course: WorkbookCourse }) {
  return (
    <Link
      href={`/workbooks/${course.slug}`}
      className="group flex h-full flex-col gap-5 rounded-3xl border border-line bg-white p-4 transition-colors hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <WorkbookCover course={course} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
      <div className="flex flex-1 flex-col gap-2 px-2 pb-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-petrol">
          {course.examBoard} · {course.specCode}
        </p>
        <h3 className="text-[22px] leading-7 text-ink">{course.name}</h3>
        <p className="text-[15px] leading-6 text-ink-muted">
          {course.topics.length} topic workbooks · {course.tier}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[15px] font-semibold text-ink">
          Choose topics
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function WorkbooksPage() {
  return (
    <div className="bg-cream">
      <section className="page-container pb-12 pt-12 md:pb-16 md:pt-16" aria-labelledby="workbooks-title">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <Stagger className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-mist px-4 py-1.5 text-[13px] font-semibold uppercase leading-[18px] tracking-wider text-petrol">
              <CrownMark className="h-3.5 w-4 text-[#D99B38]" strokeWidth={4} dotRadius={3.5} />
              Crown Topic Workbooks
            </span>
            <h1 id="workbooks-title" className="text-ink">
              Workbooks for the topics your child needs.
            </h1>
            <p className="lead max-w-2xl">
              Choose your child&rsquo;s course, then tick the topics you want.
              Each workbook is mapped to the exam board&rsquo;s specification
              and available without tuition.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {WORKBOOK_DETAILS.map((detail) => (
                <li key={detail} className="rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-medium leading-[18px] text-ink">
                  {detail}
                </li>
              ))}
            </ul>
          </Stagger>
          <Reveal className="lg:col-span-5">
            <div className="space-y-3 rounded-3xl bg-ink-soft p-7 text-[#F4EFF2]">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">Any mix of topics</p>
              <dl className="grid grid-cols-4 gap-2 text-center">
                {[
                  ["1", "£18"],
                  ["2", "£34"],
                  ["3", "£48"],
                  ["4", "£60"],
                ].map(([n, price]) => (
                  <div key={n} className="rounded-2xl bg-white/[0.06] px-2 py-3">
                    <dt className="text-[13px] text-ink-faint">{n === "1" ? "1 workbook" : `${n} for`}</dt>
                    <dd className="font-display text-[1.75rem] leading-9 text-white">{price}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-[14px] leading-[22px] text-ink-faint">
                Free collection in Leeds, or postage at cost. Nothing is charged
                online: we confirm your order and how to pay by email.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {sections.map((section) => {
        const courses = workbookCourses.filter((course) => course.group === section.group);
        return (
          <section
            key={section.group}
            id={section.group.toLowerCase()}
            className="page-container scroll-mt-28 pb-16 md:pb-20"
            aria-labelledby={`${section.group}-title`}
          >
            <Reveal>
              <div className="mb-8 flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h2 id={`${section.group}-title`} className="text-ink">
                  {section.title}
                </h2>
                <p className="text-[15px] leading-6 text-ink-muted">{section.note}</p>
              </div>
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {courses.map((course) => (
                  <li key={course.slug}>
                    <CourseCard course={course} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        );
      })}

      <section className="page-container pb-20 md:pb-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-mist p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-[1.75rem] leading-9 text-ink md:text-[1.75rem] md:leading-9">Not sure which course your child is on?</h2>
            <p className="text-[17px] leading-[27px] text-ink-muted">
              Open any course and tell us your child&rsquo;s school and what they
              are struggling with. We&rsquo;ll check the exam board and units for you.
            </p>
          </div>
          <Link
            href={`/workbooks/${workbookCourses[0].slug}#order`}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-cream transition-colors hover:bg-ink-soft"
          >
            Ask us to check
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
