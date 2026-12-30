import type { ReactNode } from "react";
import { SectionLink } from "@/components/layout/section-link";
import { crown } from "@/lib/constants";
import { Arrow } from "./arrow";
import { SolidCrown } from "./crown-mark";

function Programme({ id, title, years, children, fees, aside, describedBy }: {
  id: string;
  title: string;
  years: string;
  aside?: ReactNode;
  describedBy?: string;
  children: ReactNode;
  fees: ReactNode;
}) {
  return (
    <article id={id} tabIndex={-1} aria-labelledby={id + "-name"} aria-describedby={describedBy}
      className="grid items-start justify-between gap-y-5 border-t-2 border-ink py-7 md:grid-cols-[52%_43%] lg:grid-cols-[27%_35%_28%] lg:grid-rows-[auto_1fr] lg:py-9">
      <header className="space-y-2">
        <h3 id={id + "-name"} className="text-[clamp(1.625rem,2.15vw,1.9375rem)] leading-tight">{title}</h3>
        <p className="font-semibold text-banner">{years}</p>
      </header>
      <div className="md:col-start-2 md:row-span-3 md:row-start-1 lg:col-start-3 lg:row-span-2">
        {fees}
      </div>
      <div className="max-w-[60ch] space-y-3 text-[17px] lg:text-lg lg:col-start-2 lg:row-span-2 lg:row-start-1 [&>p]:leading-normal">
        {children}
      </div>
      {aside && <div className="lg:col-start-1 lg:row-start-2">{aside}</div>}
    </article>
  );
}

function Fee({ label, amount, note, recommended }: {
  label: string; amount: number; note?: string; recommended?: boolean;
}) {
  return (
    <div className={recommended
      ? "-mx-3 flex items-center justify-between gap-3 bg-marigold px-3 py-3"
      : "flex items-baseline justify-between gap-3 py-3 first:pt-0 last:pb-0"}>
      <dt>
        {label}
        {recommended && <strong className="block">Recommended</strong>}
        {note && <span className="mt-0.5 block text-base">{note}</span>}
      </dt>
      <dd className="shrink-0 font-display text-2xl leading-tight tabular-nums xl:text-[26px]">£{amount}</dd>
    </div>
  );
}

export function Programmes() {
  return (
    <section id="programmes" className="home-section bg-mist text-[17px] lg:text-lg" aria-labelledby="fees-heading">
      <div className="page-container">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="fees-heading" className="home-heading">Tuition &amp; fees</h2>
          <SectionLink className="text-link" href="#booklets">Booklets and lessons</SectionLink>
        </div>

        <Programme id="accelerator" title="Progress Accelerator" years="One-to-one · Years 9 to 11" describedBy="teaching-dates"
          fees={
            <>
              <p className="mb-3 font-semibold">Monthly fees</p>
              <dl>
                <Fee label="1 session a week" amount={195} />
                <Fee label="2 sessions a week" amount={350} recommended />
                <Fee label="3 sessions a week" amount={495} />
              </dl>
              <p className="mt-4 text-base">45 minutes per session, weekly in term time.</p>
            </>
          }
          aside={
            <>
              <p>Diagnostic assessment · £{crown.assessmentFee} per subject. Science counts as one subject.</p>
              <SectionLink href="/consultation#diagnostic" className="text-link text-ink">How the assessment works <Arrow /></SectionLink>
            </>
          }>
          <p>For pupils who need to catch up quickly or prepare for exams. I plan Science and Maths lessons around the gaps in your child’s assessment and the questions their exam board sets.</p>
          <p>I set and mark homework and share videos that follow the curriculum. I check progress and send you a report every half term. We meet once a term.</p>
        </Programme>

        <div id="higher-tier" className="border-t-2 border-ink py-6">
          <p className="eyebrow text-lg lg:text-xl"><SolidCrown className="w-9 text-marigold" />For pupils aiming for grades 7 to 9</p>
          <p className="mt-1">Structure and Exam Masterclasses cover AQA Combined or Triple Science and Pearson Edexcel Maths at Higher tier only.</p>
        </div>

        <Programme id="structure" title="Structure" years="Videos only · Years 9 to 11" describedBy="higher-tier teaching-dates"
          fees={<dl><Fee label="Per month" amount={50} /></dl>}
          aside={<p>Years 10 and 11 can add live masterclasses.</p>}>
          <p>Your child follows a step-by-step GCSE plan, using recorded Science and Maths lessons to study independently. I check progress every half term and send you a report each term.</p>
        </Programme>

        <Programme id="masterclasses" title="Exam Masterclasses" years="Live online · Years 10 and 11" describedBy="higher-tier"
          fees={
            <dl className="divide-y divide-ink/20">
              <Fee label="Per holiday" amount={100} />
              <Fee label="Year 11 exam revision" note="All nine night-before sessions" amount={180} />
              <Fee label="Year 11, February to June" note="Three holidays and all nine revision sessions" amount={425} />
            </dl>
          }
          aside={<p>October half term, February half term, Easter and May half term.</p>}>
          <p>Each holiday includes four live exam masterclasses, one hour each for Biology, Chemistry, Physics and Maths.</p>
          <p>Year 11 pupils can also join nine revision sessions, each on the night before an exam.</p>
        </Programme>

        <Programme id="foundations" title="Foundations" years="Years 7 and 8"
          fees={
            <>
              <dl><Fee label="Year 8 bridging videos" note="Per month" amount={40} /></dl>
              <p className="mt-3 text-[17px] leading-normal">Recorded lessons follow the curriculum from Year 8 into Year 9. I help pupils prepare for school exams, check progress every half term and send a report each term.</p>
              <a href={`mailto:${crown.email}?subject=Year%208%20Foundations`} className="text-link text-base">Email us to join Year 8 <Arrow /></a>
            </>
          }
          aside={
            <>
              <p>Email us first for advice on what suits your child.</p>
              <a className="text-link max-w-full text-ink [overflow-wrap:anywhere]" href={`mailto:${crown.email}`}>{crown.email}</a>
            </>
          }>
          <div>
            <p className="leading-normal"><strong className="font-semibold">Year 7 pupils</strong> are set to be the first to take the new GCSEs. We’ll build the programme once the details are final.</p>
            <a href={`mailto:${crown.email}?subject=Year%207%20waiting%20list`} className="text-link text-base">Join the Year 7 waiting list <Arrow /></a>
          </div>
        </Programme>

        <div id="teaching-dates" className="grid gap-y-2 border-t border-ink pt-5 lg:grid-cols-[30%_1fr]">
          <h3 className="font-sans text-[17px] font-semibold">Teaching dates</h3>
          <p>Progress Accelerator and Structure run from September to January (five months) and February to July (six months). Year 11 finishes in June.</p>
        </div>
      </div>
    </section>
  );
}
