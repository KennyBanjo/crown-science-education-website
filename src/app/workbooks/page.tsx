import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveDivider } from "@/components/crown/wave-divider";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownMark } from "@/components/crown/crown-mark";
import { WorkbookCatalogue } from "@/components/workbooks/workbook-catalogue";
import { BUNDLE_PRICES, WORKBOOK_DETAILS, catalogueCourse, workbookCourses } from "@/lib/workbooks";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Crown Topic Workbooks | Crown Science Education",
  description:
    "Teacher-written GCSE and IGCSE Science and Maths topic workbooks. 40 pages, full-colour A4, exam-style questions with full answers. £18 each, or 4 for £60.",
  path: "/workbooks",
});

const helpFacts = [
  { title: "40-page A4", body: "Full-colour printed workbooks" },
  { title: "Full answers", body: "Exam-style questions, all answered" },
  { title: "Free collection", body: "In Leeds, or post at cost" },
];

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

      <WaveDivider className="mt-4" />
      <section className="bg-ink-soft pb-16 pt-8 text-[#F4EFF2] md:pb-20 md:pt-12" aria-labelledby="help-title">
        <Reveal className="page-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-line/20 shadow-xl">
              <Image
                src="/images/workbooks/edexcel-gcse-chemistry-cover.png"
                alt="Cover of a Crown Pearson Edexcel GCSE Chemistry topic workbook"
                width={1600}
                height={820}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">Need help choosing?</p>
              <h2 id="help-title" className="text-balance text-[#F4EFF2]">
                Not sure which course your child is on?
              </h2>
              <p className="max-w-xl text-[17px] leading-[27px] text-ink-faint">
                Open any course and tell us your child&rsquo;s school and what they
                are struggling with. We&rsquo;ll check the exam board and units for
                you before anything is printed or posted.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-3">
              {helpFacts.map((fact) => (
                <li key={fact.title} className="space-y-1 rounded-2xl border border-line/20 bg-ink/40 p-4">
                  <p className="text-[13px] font-semibold leading-[18px] text-marigold">{fact.title}</p>
                  <p className="text-[13px] leading-5 text-ink-faint">{fact.body}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button size="lg" className="gap-2" asChild>
                <Link href={`/workbooks/${workbookCourses[0].slug}#not-sure`}>
                  Ask us to check
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-line/40 text-[#F4EFF2] hover:bg-ink hover:text-[#F4EFF2]"
                asChild
              >
                <Link href="/consultation">Book a consultation</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
