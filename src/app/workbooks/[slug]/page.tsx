import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveDivider } from "@/components/crown/wave-divider";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownMark } from "@/components/crown/crown-mark";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { WorkbookOrderForm } from "@/components/workbooks/workbook-order-form";
import { SINGLE_PRICE, WORKBOOK_DETAILS, courseImage, getCourse, topicsBySubject, workbookCourses } from "@/lib/workbooks";
import { crown } from "@/lib/constants";
import { SITE_NAME, jsonLdScript, pageMetadata } from "@/lib/seo";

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
  return pageMetadata({
    title: `${course.name} Workbooks | Crown Science Education`,
    description: `${course.topics.length} teacher-written topic workbooks for ${course.name} (${course.specCode}). 40 pages, full-colour A4, exam-style questions with full answers. £18 each, or 4 for £60.`,
    path: `/workbooks/${course.slug}`,
  });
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

  const url = `${crown.siteUrl}/workbooks/${course.slug}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${course.name} topic workbooks`,
    description: `Teacher-written topic workbooks for ${course.examBoard} ${course.qualification} ${course.specCode}: 40 pages, full-colour A4, exam-style questions with full answers.`,
    image: `${crown.siteUrl}${courseImage(course.slug) ?? "/opengraph-image"}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    url,
    offers: {
      "@type": "Offer",
      price: SINGLE_PRICE,
      priceCurrency: "GBP",
      url,
      seller: { "@id": `${crown.siteUrl}/#organization` },
    },
  };

  return (
    <div className="bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(productJsonLd)} />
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

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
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
              <div className="space-y-4 rounded-2xl border border-line bg-white p-4">
                <WorkbookCover course={course} sizes="(max-width: 1024px) 100vw, 460px" priority className="rounded-xl" />
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 px-1 pb-1">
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

      <WaveDivider />
      <section className="bg-ink-soft pb-16 pt-8 text-[#F4EFF2] md:pb-20 md:pt-12" aria-labelledby="tuition-title">
        <Reveal className="page-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">Need teaching too?</p>
            <h2 id="tuition-title" className="text-balance text-[#F4EFF2]">
              Pair your workbooks with live online tuition.
            </h2>
            <p className="text-[17px] leading-[27px] text-ink-faint">
              Start with a free 25-minute consultation with Taiwo Adeyemi to see
              whether one-to-one, small-group or independent support fits your
              child best.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3.5">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/consultation">
                Book a consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-line/40 text-[#F4EFF2] hover:bg-ink hover:text-[#F4EFF2]"
              asChild
            >
              <Link href="/workbooks">All workbooks</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
