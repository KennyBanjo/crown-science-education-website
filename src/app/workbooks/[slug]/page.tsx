import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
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

  const groups = topicsBySubject(course);
  const facts = [
    { label: "Exam board", value: course.examBoard },
    { label: "Qualification", value: `${course.qualification} ${course.specCode}` },
    { label: "Tier", value: course.tier },
    { label: "Workbooks", value: `${course.topics.length} topics` },
  ];

  return (
    <div className="bg-cream">
      <div className="page-container pt-8">
        <Link href="/workbooks" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink-muted hover:text-petrol">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All workbooks
        </Link>
      </div>

      <section className="page-container pb-20 pt-4 md:pb-24" aria-labelledby="course-title">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <WorkbookCover course={course} sizes="(max-width: 1024px) 100vw, 40vw" priority className="mx-auto max-w-md lg:max-w-none" />
            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white">
              {facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={`space-y-1 p-4 ${index % 2 === 0 ? "border-r border-line" : ""} ${index < 2 ? "border-b border-line" : ""}`}
                >
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">{fact.label}</dt>
                  <dd className="text-[15px] font-semibold leading-6 text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="eyebrow">
                {course.examBoard} · {course.specCode}
              </p>
              <h1 id="course-title" className="text-ink">
                {course.name}
              </h1>
              <p className="lead">
                Tick the topics your child needs. Each topic is a separate
                workbook, so you only buy what helps.
                {course.higherOnlyFlagged && " Every workbook covers Foundation and Higher, with Higher-only content flagged."}
              </p>
              <p className="text-[15px] leading-6 text-ink-muted">{WORKBOOK_DETAILS.join(" · ")}</p>
            </div>

            <div id="order" className="scroll-mt-28 rounded-3xl border border-line bg-white p-5 md:p-8">
              <WorkbookOrderForm course={course} groups={groups} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
