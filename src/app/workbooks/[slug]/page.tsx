import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink } from "@/components/crown/booking-link";
import { notFound } from "next/navigation";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { SectionLink } from "@/components/layout/section-link";
import { SolidCrown } from "@/components/crown/crown-mark";
import { WaveDivider } from "@/components/crown/wave-divider";
import { CourseOrder } from "@/components/workbooks/course-order";
import { products, pounds, printPrices } from "@/lib/workbooks/pricing";
import { courseImage, getCourse, topicsBySubject, workbookCourses } from "@/lib/workbooks";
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
    description: `${course.topics.length} topics for ${course.name} (${course.specCode}). See what each unit covers and choose a lesson PDF, a 40-page unit PDF or a printed workbook.`,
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
    name: `${course.name} printed topic workbooks`,
    description: `Teacher-written topic workbooks for ${course.examBoard} ${course.qualification} ${course.specCode}: 40 pages, full-colour A4, exam-style questions with full answers.`,
    image: `${crown.siteUrl}${courseImage(course.slug) ?? "/opengraph-image"}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    url,
    offers: {
      "@type": "Offer",
      price: printPrices[1] / 100,
      priceCurrency: "GBP",
      url,
      seller: { "@id": `${crown.siteUrl}/#organization` },
    },
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(productJsonLd)} />
      <section aria-labelledby="course-title" className="relative bg-banner text-white">
        <div className="page-container relative z-10 grid items-end justify-between gap-y-7 pb-[72px] pt-7 lg:grid-cols-[49%_45%] lg:pt-14">
          <div className="w-full max-w-[620px] max-lg:mx-auto lg:pb-10">
            <SectionLink href="/workbooks#catalogue" className="text-link mb-3 font-semibold focus-visible:outline-white sm:text-xl">
              <SolidCrown className="w-8 text-marigold sm:w-[38px]" /> All courses
            </SectionLink>
            <h1 id="course-title" className="text-[clamp(1.875rem,9.5vw,3.75rem)] leading-[1.12] tracking-[-.025em] lg:text-[clamp(3rem,4.6vw,4.125rem)]">{course.name}</h1>
            <p className="mb-7 mt-[22px] text-lg leading-normal sm:text-xl">
              Each unit covers one topic in 40 pages of exam-style questions and full answers. Choose a PDF, a full-colour A4 printed booklet or a single 45-minute lesson PDF.
              {course.higherOnlyFlagged && " Higher-only content is marked throughout."}
            </p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 border-y border-white/40 py-5">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="font-semibold sm:text-lg">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-6 sm:text-lg [&_a]:font-semibold [&_a]:focus-visible:outline-white">
              <SectionLink href="#topics" className="text-link">Choose your topics</SectionLink>
              <SectionLink href="#not-sure" className="text-link">Ask for advice</SectionLink>
            </div>
          </div>
          <div className="mx-auto -mb-32 w-full max-w-[620px]">
            <dl className="mb-10 divide-y divide-white/40 border-y border-white/40">
              {products.map(({ key, name, price }) => (
                <div key={key} className="flex items-baseline justify-between gap-3 py-3.5">
                  <dt className="text-lg font-semibold">{name}</dt>
                  <dd className="font-display text-2xl leading-tight tabular-nums">{pounds(price)}</dd>
                </div>
              ))}
            </dl>
            <div className="rotate-[1.6deg] shadow-[10px_12px_0_rgba(30,30,31,0.18)]">
              <WorkbookCover course={course} sizes="(max-width: 688px) 90vw, (max-width: 1023px) 620px, (max-width: 1354px) 40vw, 537px" priority />
            </div>
          </div>
        </div>
        <WaveDivider white />
      </section>
      <div className="relative pb-28 pt-28 lg:pb-40 lg:pt-32">
        <CourseOrder slug={course.slug} groups={topicsBySubject(course)} />
        <WaveDivider mirrored />
      </div>
      <section className="bg-banner text-white">
        <div className="page-container grid items-start justify-between gap-y-5 pb-14 pt-6 lg:grid-cols-[40%_52%] lg:pb-24 lg:pt-10">
          <h2 className="home-heading">Live online tuition</h2>
          <div className="space-y-6">
            <p className="text-xl leading-normal">Ask Taiwo about one-to-one tuition, recorded lessons or live exam masterclasses alongside your workbooks.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <BookingLink gold />
              <Link href="/workbooks" className="text-link text-lg font-semibold focus-visible:outline-white">All workbooks</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
