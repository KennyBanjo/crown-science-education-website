import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownMark } from "@/components/crown/crown-mark";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { WorkbookOrderForm } from "@/components/workbooks/workbook-order-form";
import { WORKBOOK_DETAILS, getCourse, topicsBySubject, workbookCourses } from "@/lib/workbooks";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return workbookCourses.map((course) => ({ slug: course.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return {
    title: `${course.name} Workbooks | Crown Science Education`,
    description: `${course.topics.length} teacher-written topic workbooks for ${course.name} (${course.specCode}). 40 pages, full-colour A4, exam-style questions with full answers. £18 each, or 4 for £60.`,
  };
}

export default async function WorkbookCoursePage({ params }: Params) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const facts = [
    { label: "Exam board", value: course.examBoard },
    { label: "Qualification", value: `${course.qualification} ${course.specCode}` },
    { label: "Tier", value: course.tier },
    { label: "Workbooks", value: `${course.topics.length} topics` },
  ];

  return (
    <div className="bg-cream">
      <section className="page-container pb-10 pt-10 md:pb-12 md:pt-14" aria-labelledby="course-title">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/workbooks"
              className="inline-flex min-h-11 items-center text-[15px] font-medium text-petrol underline-offset-4 hover:underline"
            >
              &larr; All workbooks
            </Link>
            <span className="text-line" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-1 text-[13px] font-semibold leading-[18px] text-petrol">
              <CrownMark className="h-3 w-3.5 text-[#D99B38]" strokeWidth={4} dotRadius={3.5} />
              {course.examBoard} · {course.specCode}
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <Stagger className="space-y-4 lg:col-span-7">
              <h1 id="course-title" className="text-ink">
                {course.name}
              </h1>
              <p className="lead max-w-2xl">
                Tick the topics your child needs. Each topic is a separate
                workbook, so you only buy what helps.
                {course.higherOnlyFlagged &&
                  " Every workbook covers Foundation and Higher, with Higher-only content flagged."}
              </p>
              <ul className="flex flex-wrap gap-2.5 pt-1">
                {WORKBOOK_DETAILS.map((detail) => (
                  <li key={detail} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium leading-[18px] text-ink">
                    {detail}
                  </li>
                ))}
              </ul>
            </Stagger>

            <Reveal className="lg:col-span-5">
              <div className="flex gap-5 rounded-2xl border border-line bg-white p-4">
                <WorkbookCover course={course} sizes="160px" priority className="w-32 shrink-0 rounded-xl sm:w-36" />
                <dl className="grid flex-1 grid-cols-1 content-center gap-3 sm:grid-cols-2">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[12px] font-medium uppercase tracking-wider text-ink-muted">{fact.label}</dt>
                      <dd className="text-[15px] font-semibold leading-6 text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="order" className="page-container scroll-mt-28 pb-20 md:pb-24" aria-label="Order workbooks">
        <WorkbookOrderForm course={course} groups={topicsBySubject(course)} />
      </section>
    </div>
  );
}
