import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownMark } from "@/components/crown/crown-mark";
import { WorkbookCatalogue } from "@/components/workbooks/workbook-catalogue";
import { BUNDLE_PRICES, WORKBOOK_DETAILS, catalogueCourse, workbookCourses } from "@/lib/workbooks";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Crown Topic Workbooks | Crown Science Education",
  description:
    "Teacher-written GCSE and IGCSE Science and Maths topic workbooks. 40 pages, full-colour A4, exam-style questions with full answers. £18 each, or 4 for £60.",
};

const prices = [1, 2, 3, 4].map((n) => ({
  n,
  label: n === 1 ? "1 workbook" : `${n} for`,
  price: `£${BUNDLE_PRICES[n]}`,
}));

export default function WorkbooksPage() {
  return (
    <div className="bg-cream">
      <section className="page-container pb-10 pt-12 md:pt-16" aria-labelledby="workbooks-title">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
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
            <ul className="flex flex-wrap gap-2.5 pt-1">
              {[...WORKBOOK_DETAILS, "Any mix of topics"].map((detail) => (
                <li key={detail} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium leading-[18px] text-ink">
                  {detail}
                </li>
              ))}
            </ul>
          </Stagger>

          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-ink-soft p-7 text-[#F4EFF2]">
              <CrownMark
                className="pointer-events-none absolute -bottom-8 -right-8 h-36 w-44 -rotate-12 text-[#EEB45B]/10"
                strokeWidth={2.5}
                dotRadius={3}
              />
              <div className="relative space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">Bundle pricing</p>
                <dl className="grid grid-cols-2 gap-3">
                  {prices.map(({ n, label, price }) => {
                    const best = n === 4;
                    return (
                      <div
                        key={n}
                        className={cn(
                          "rounded-2xl border px-4 py-3",
                          best ? "border-marigold/40 bg-marigold/15" : "border-white/10 bg-white/5"
                        )}
                      >
                        <dt className={cn("text-[13px] leading-[18px]", best ? "font-semibold text-marigold" : "text-ink-faint")}>
                          {label}
                        </dt>
                        <dd className={cn("font-display text-[26px] font-bold leading-[34px]", best ? "text-marigold" : "text-[#F4EFF2]")}>
                          {price}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                <p className="text-[15px] leading-6 text-ink-faint">
                  Free collection in Leeds, or postage at cost. Nothing is
                  charged online: we confirm your order and how to pay by email.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WorkbookCatalogue courses={workbookCourses.map(catalogueCourse)} />

      <section className="page-container pb-20 md:pb-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-butter p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#624000]">Need help choosing?</p>
            <h2 className="text-[1.75rem] leading-9 text-ink md:text-[1.75rem] md:leading-9">
              Not sure which course your child is on?
            </h2>
            <p className="text-[17px] leading-[27px] text-ink-muted">
              Open any course and tell us your child&rsquo;s school and what they
              are struggling with. We&rsquo;ll check the exam board and units for you.
            </p>
          </div>
          <Link
            href={`/workbooks/${workbookCourses[0].slug}#not-sure`}
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-semibold text-cream transition-colors hover:bg-ink-soft"
          >
            Ask us to check
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
