import type { Metadata } from "next";
import { Arrow } from "@/components/crown/arrow";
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
    <div className="page-container">
      <section className="grid items-center gap-7 py-10 md:py-16 lg:grid-cols-[47%_48%] lg:justify-between">
        <div className="space-y-5">
          <p className="eyebrow">GCSE &amp; IGCSE Science and Maths</p>
          <h1>Crown topic workbooks</h1>
          <p className="lead">Choose your child’s course to see each topic and what it covers. Taiwo writes the questions to match the exam board and includes full answers. You can order without joining tuition.</p>
          <dl className="divide-y divide-line border-y border-line">
            {products.map(({ key, name, price, detail }) => (
              <div key={key} className="flex items-baseline justify-between gap-3 py-3">
                <dt className="text-lg font-medium">{name}
                  <span className="block text-[15px] font-normal text-ink-muted">{detail}</span>
                </dt>
                <dd className="font-display text-xl tabular-nums">{pounds(price)}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-x-6">
            <SectionLink href="#catalogue" className="text-link">Choose a course <Arrow className="rotate-90" /></SectionLink>
            <SectionLink href="#not-sure" className="text-link">Ask for advice <Arrow className="rotate-90" /></SectionLink>
            <SectionLink href="#order" className="text-link">Quick order <Arrow className="rotate-90" /></SectionLink>
          </div>
        </div>
        <WorkbookDisplay priority />
      </section>
      <WorkbookCatalogue courses={workbookCourses.map((course) => ({
        ...catalogueCourse(course),
        cover: <WorkbookCover course={course} sizes="(min-width: 768px) 176px, 104px" />,
      }))} />
      <section id="order" className="chapter" aria-labelledby="order-title">
        <div className="space-y-5">
          <h2 id="order-title">Quick order or enquiry</h2>
          <p className="text-lg">Already know what you need? Tell us the course and topics here. If you’re unsure, choose “Ask a question” and Taiwo will help you decide.</p>
          <p>We’ll confirm your order and how to pay by email. Taiwo emails the PDFs and posts printed booklets on request. Postage is charged at cost.</p>
        </div>
        <WorkbookOrderForm />
      </section>
    </div>
  );
}
