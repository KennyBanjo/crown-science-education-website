import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink } from "@/components/crown/booking-link";
import { notFound } from "next/navigation";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { SectionLink } from "@/components/layout/section-link";
import { Arrow } from "@/components/crown/arrow";
import { WorkbookRecommendation } from "@/components/workbooks/workbook-recommendation";
import { WorkbookOrderForm } from "@/components/workbooks/workbook-order-form";
import { SINGLE_PRICE, courseImage, getCourse, topicsBySubject, workbookCourses } from "@/lib/workbooks";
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
    <div className="page-container">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(productJsonLd)} />
      <section className="grid items-center gap-8 py-10 lg:grid-cols-[55%_39%] lg:justify-between lg:gap-0 lg:py-14">
        <div className="space-y-5">
          <Link href="/workbooks" className="text-link">← All workbooks</Link>
          <h1 className="text-[clamp(2rem,4.4vw,3.75rem)]">{course.name}</h1>
          <p className="lead max-w-2xl">
            Choose a separate workbook for each topic. Each has 40 full-colour A4 pages
            with exam-style questions and full answers.
            {course.higherOnlyFlagged && " Higher-only content is marked throughout."}
          </p>
          <dl className="grid grid-cols-2 gap-4 border-t border-line pt-5">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[15px] text-ink-muted">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <SectionLink href="#not-sure" className="text-link">Request a recommendation <Arrow className="rotate-90" /></SectionLink>
        </div>
        <WorkbookCover course={course} sizes="(max-width: 1024px) 90vw, 38vw" priority />
      </section>
      <section id="order" className="border-t border-ink py-10 md:py-16" aria-label="Order workbooks">
        <WorkbookOrderForm course={course} groups={topicsBySubject(course)} />
      </section>
      <WorkbookRecommendation courseSlug={course.slug} />
      <section className="chapter">
        <h2>Live online tuition</h2>
        <div className="space-y-5">
          <p className="text-lg">Talk to Taiwo about individual lessons, small groups or independent support alongside your workbooks.</p>
          <div className="flex flex-wrap items-center gap-5">
            <BookingLink />
            <Link href="/workbooks" className="text-link">All workbooks</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
