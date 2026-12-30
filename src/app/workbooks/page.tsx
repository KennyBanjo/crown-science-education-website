import type { Metadata } from "next";
import { SolidCrown } from "@/components/crown/crown-mark";
import { WaveDivider } from "@/components/crown/wave-divider";
import { SectionLink } from "@/components/layout/section-link";
import { WorkbookCatalogue } from "@/components/workbooks/workbook-catalogue";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { catalogueCourse, workbookCourses } from "@/lib/workbooks";
import { WorkbookDisplay } from "@/components/workbooks/workbook-display";
import { WorkbookOrderForm } from "@/components/workbooks/workbook-order-form";
import { pageMetadata } from "@/lib/seo";
import { products, pounds } from "@/lib/workbooks/pricing";

export const metadata: Metadata = pageMetadata({
  title: "Crown Topic Workbooks | Crown Science Education",
  description: "Order Science and Maths lessons, 40-page unit PDFs or printed Crown workbooks. Ask Taiwo for help choosing a topic.",
  path: "/workbooks",
});

export default function WorkbooksPage() {
  return (
    <div className="bg-white">
      <section aria-labelledby="workbooks-heading" className="relative bg-banner text-white">
        <div className="page-container relative z-10 grid items-end justify-between gap-y-7 pb-[72px] pt-7 lg:grid-cols-[47.5%_48%] lg:pt-16">
          <div className="max-w-[620px] max-lg:mx-auto lg:pb-10">
            <p className="mb-4 flex items-center gap-3 text-base font-semibold sm:text-xl">
              <SolidCrown className="w-8 text-marigold sm:w-[38px]" />
              GCSE &amp; IGCSE Science and Maths
            </p>
            <h1 id="workbooks-heading" className="text-[clamp(2.25rem,10.25vw,4rem)] leading-[1.12] tracking-[-.025em] lg:text-[clamp(3rem,5vw,4.5rem)]">Crown topic workbooks</h1>
            <p className="mb-7 mt-[22px] max-w-[560px] text-lg leading-normal sm:text-xl">Choose your child’s course to see each topic and what it covers. Taiwo writes the questions to match the exam board and includes full answers. You can order without joining tuition.</p>
            <dl className="divide-y divide-white/40 border-y border-white/40">
              {products.map(({ key, name, price, detail }) => (
                <div key={key} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-3.5">
                  <dt className="text-lg font-semibold">{name}</dt>
                  <dd className="font-display text-2xl leading-tight tabular-nums">{pounds(price)}</dd>
                  <dd className="col-span-2 text-[17px]">{detail}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-lg [&_a]:font-semibold [&_a]:focus-visible:outline-white">
              <SectionLink href="#catalogue" className="text-link">Choose a course</SectionLink>
              <SectionLink href="#not-sure" className="text-link">Ask for advice</SectionLink>
              <SectionLink href="#order" className="text-link">Quick order</SectionLink>
            </div>
          </div>
          <div className="mx-auto -mb-32 w-full max-w-[580px] rotate-[1.6deg] shadow-[10px_12px_0_rgba(30,30,31,0.18)]">
            <WorkbookDisplay priority />
          </div>
        </div>
        <WaveDivider white />
      </section>

      <WorkbookCatalogue courses={workbookCourses.map((course) => ({
        ...catalogueCourse(course),
        cover: <WorkbookCover course={course} thumbnail sizes="(max-width: 767px) 124px, (max-width: 1023px) 43vw, (max-width: 1231px) 28vw, 277px" />,
      }))} />

      <section className="bg-mist" aria-labelledby="order-title">
        <div className="page-container grid items-start justify-between gap-y-10 py-14 lg:grid-cols-[40%_51%] lg:py-24">
          <div className="max-w-[460px] space-y-4 text-lg">
            <h2 id="order-title" className="home-heading">Quick order or enquiry</h2>
            <p className="text-xl leading-normal">Already know what you need? Tell us the course and topics here. If you’re unsure, choose “Ask a question” and Taiwo will help you decide.</p>
            <p>We’ll confirm your order, any postage costs and how to pay by email.</p>
          </div>
          <WorkbookOrderForm />
        </div>
      </section>
    </div>
  );
}
