import type { Metadata } from "next";
import { SectionLink } from "@/components/layout/section-link";
import { pageMetadata } from "@/lib/seo";
import { WorkbookCatalogue } from "@/components/workbooks/workbook-catalogue";
import { WorkbookCover } from "@/components/workbooks/workbook-cover";
import { WorkbookDisplay } from "@/components/workbooks/workbook-display";
import { BookingLink } from "@/components/crown/booking-link";
import { Arrow } from "@/components/crown/arrow";
import { BUNDLE_PRICES, catalogueCourse, workbookCourses } from "@/lib/workbooks";

export const metadata: Metadata = pageMetadata({
  title: "Crown Topic Workbooks | Crown Science Education",
  description:
    "Teacher-written GCSE and IGCSE Science and Maths topic workbooks. 40 pages, full-colour A4, exam-style questions with full answers. £18 each, or 4 for £60.",
  path: "/workbooks",
});

export default function WorkbooksPage() {
  return (
    <div className="page-container">
      <section className="grid items-center gap-8 py-10 md:py-16 lg:grid-cols-[47%_48%] lg:justify-between lg:gap-0">
        <div className="space-y-5">
          <p className="eyebrow">GCSE &amp; IGCSE Science and Maths</p>
          <h1>Crown topic workbooks</h1>
          <p className="lead">Each workbook covers one topic in 40 full-colour A4 pages. Taiwo writes the questions to match your exam board and includes full answers.</p>
          <dl className="grid grid-cols-4 border-y border-line py-4">
            {Object.entries(BUNDLE_PRICES).map(([count, price]) => (
              <div key={count}>
                <dt className="text-[15px] text-ink-muted">{count} {count === "1" ? "book" : "books"}</dt>
                <dd className="mt-1 font-display text-xl md:text-2xl">£{price}</dd>
              </div>
            ))}
          </dl>
          <p>Available without tuition. Collect free in Leeds or pay postage at cost. We’ll confirm your order and payment details by email.</p>
          <SectionLink href="#catalogue" className="text-link">Choose a course <Arrow className="rotate-90" /></SectionLink>
        </div>
        <WorkbookDisplay />
      </section>
      <WorkbookCatalogue courses={workbookCourses.map((course) => ({
        ...catalogueCourse(course),
        cover: <WorkbookCover course={course} sizes="(min-width: 768px) 176px, 104px" />,
      }))} />
      <section className="chapter">
        <h2>Unsure of the exam board?</h2>
        <div>
          <p className="mb-5 text-lg">Tell us your child’s school and the topic they’re finding difficult. We’ll check the course and units before we print anything.</p>
          <div className="flex flex-wrap items-center gap-5">
            <SectionLink href={`/workbooks/${workbookCourses[0].slug}#not-sure`} className="text-link">Ask us to check <Arrow /></SectionLink>
            <BookingLink />
          </div>
        </div>
      </section>
    </div>
  );
}
