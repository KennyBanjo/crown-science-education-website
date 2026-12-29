import type { Metadata } from "next";
import Image from "next/image";
import { SectionLink } from "@/components/layout/section-link";
import { Arrow } from "@/components/crown/arrow";
import { BookingLink } from "@/components/crown/booking-link";
import { CrownMark } from "@/components/crown/crown-mark";
import { CrownPillars } from "@/components/crown/crown-pillars";
import { DiagnosticExample } from "@/components/crown/diagnostic-example";
import { StageExplorer } from "@/components/crown/stage-explorer";
import { WaveDivider } from "@/components/crown/wave-divider";
import { WorkbookDisplay } from "@/components/workbooks/workbook-display";
import { editorialImages } from "@/lib/editorial-images";
import { crown } from "@/lib/constants";
import { Programmes } from "@/components/crown/programmes";
import { WorkbookOrderForm } from "@/components/workbooks/workbook-order-form";
import { jsonLdScript, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GCSE & IGCSE Science and Maths Tuition Online | Crown Science Education",
  description:
    "Online Science and Maths for Years 7–11. Compare one-to-one tuition, recorded lessons and live exam masterclasses, or order a lesson or booklet.",
  path: "/",
});

const steps = [
  {
    title: "Book a consultation",
    body: "A free 25-minute call to talk through your child’s progress, subjects and goals.",
  },
  {
    title: "Diagnostic assessment",
    body: `A hand-marked assessment costs £${crown.assessmentFee} for Science or Maths and £${2 * crown.assessmentFee} for both. Science counts as one subject.`,
  },
  {
    title: "Results and recommendation",
    body: "You’ll get the marked papers and a written report. We’ll discuss the results with you and your child and recommend a programme.",
  },
  {
    title: "Enrol and begin",
    body: "We’ll confirm availability and agree a weekly timetable for your child’s one-to-one lessons.",
  },
];

const testimonials = [
  {
    quote:
      "I improved from a grade 4 to a grade 7 in physics. The exam technique sessions were especially helpful for longer questions.",
    who: "GCSE student, Birmingham",
  },
  {
    quote:
      "My daughter went from dreading chemistry to genuinely enjoying it. The patient, methodical approach made all the difference.",
    who: "Parent of Year 9 pupil, Manchester",
  },
  {
    quote:
      "The portal makes everything simple. We can see what was covered, what to practise next, and the resources in one place. It’s taken away the back-and-forth and helped us stay consistent between lessons.",
    who: "Parent of Year 10 pupil, London",
  },
  {
    quote:
      "Her tutoring is structured but kind. I know exactly what to revise each week and my confidence in GCSE papers has grown.",
    who: "GCSE student, Hertfordshire",
  },
  {
    quote:
      "Working with her each week brought calm to science lessons. The focus on vocabulary and explanation made everything click.",
    who: "Parent of Year 8 pupil, Islington",
  },
  {
    quote:
      "Having everything in the student portal keeps me organised. I know exactly what I’m working on each week, and I can rewatch the videos and redo the questions before the next lesson.",
    who: "GCSE student, Hertfordshire",
  },
];

export default function Home() {
  // Featured quote, one beside it, and the rest in an even two-column grid.
  const [featured, secondQuote, ...gridQuotes] = testimonials;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd)} />
      <section aria-labelledby="intro-title" className="page-container grid max-[850px]:max-w-[620px] items-center justify-between gap-y-8 pb-8 pt-9 min-[851px]:grid-cols-[49%_47%] min-[851px]:py-[clamp(3.25rem,5vw,5rem)]">
        <div>
          <p className="eyebrow text-[15px] lg:text-lg">
            <CrownMark className="w-6 text-marigold" strokeWidth={4} dotRadius={3.5} />
            GCSE &amp; IGCSE Science and Maths
          </p>
          <h1 id="intro-title" className="-ml-[.04em] mb-[.38em] mt-[.34em] text-[clamp(2.125rem,11.7vw,5rem)] min-[851px]:text-[clamp(2.875rem,5.65vw,5rem)]">
            Where did the<br />marks go?
          </h1>
          <p className="max-w-[24em] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-normal">
            Your child might know the physics and still lose marks on the maths.
            I mark their work by hand to see exactly where they got stuck.
          </p>
          <SectionLink href="#about-taiwo" className="group my-6 flex w-fit items-center gap-3 lg:mb-9 lg:mt-8 lg:gap-4">
            <Image src={editorialImages.portrait} alt="" width={66} priority
              className="h-auto w-14 lg:w-[66px]" />
            <span>
              <strong className="text-[17px] font-semibold group-hover:underline lg:text-[19px]">Taiwo Adeyemi</strong>
              <span className="block text-balance text-[15px] text-ink-muted">
                Qualified teacher · <span className="inline-block">12+ years in UK schools</span><br />Online tuition · Years 7–11
              </span>
            </span>
          </SectionLink>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:gap-x-6">
            <BookingLink />
            <SectionLink className="text-link text-[15px] sm:text-base" href="#programmes">Tuition fees</SectionLink>
          </div>
        </div>
        <DiagnosticExample />
      </section>

      <CrownPillars />

      <section id="about-taiwo" className="page-container chapter items-center border-t-0 md:grid-cols-[37%_58%] md:justify-between md:gap-0">
        <Image src={editorialImages.about.src} alt={editorialImages.about.alt}
          sizes="(min-width: 1410px) 459px, (min-width: 768px) 34vw, (min-width: 445px) 400px, 90vw"
          className="h-auto w-full max-w-[400px] justify-self-center md:max-w-none" />
        <div className="space-y-5 text-lg">
          <p className="eyebrow text-base">
            <CrownMark className="w-6 text-marigold" strokeWidth={4} dotRadius={3.5} />
            Meet your teacher
          </p>
          <h2>Taiwo Adeyemi</h2>
          <blockquote className="max-w-[29em] border-l-[3px] border-marigold pl-5 font-display text-xl leading-relaxed md:text-2xl">
            “Crown started at home, raising my own GCSE boys. Ability was rarely the problem. Structure was.”
          </blockquote>
          <p>I’m a secondary school teacher and former Head of Department. I’ve spent over 12 years teaching in UK schools. At Crown I teach Biology, Chemistry, Physics and Maths, and write the booklets my pupils use between lessons.</p>
          <p className="text-base text-ink-muted">Founder and Director of Learning · NPQML and NPQSL · Enhanced DBS checked</p>
        </div>
      </section>

      <Programmes />

      <section id="courses" className="page-container chapter border-t-0 lg:grid-cols-[43%_52%] lg:grid-rows-[auto_1fr] lg:gap-y-6">
        <h2>Programmes by year</h2>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <StageExplorer />
        </div>
        <Image src={editorialImages.teaching.src} alt={editorialImages.teaching.alt}
          sizes="(min-width: 1410px) 534px, (min-width: 1024px) 38vw, 90vw"
          className="h-auto w-full" />
      </section>

      <section id="how-it-works" className="page-container border-t border-ink py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2>How one-to-one tuition starts</h2>
          <SectionLink href="/consultation#diagnostic" className="text-link">What the assessment covers <Arrow /></SectionLink>
        </div>
        <ol className="my-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] items-baseline gap-3 sm:block">
              <span aria-hidden="true" className="font-display text-2xl text-ink sm:mb-4 sm:block sm:border-b sm:border-line sm:pb-3">
                {index + 1}.
              </span>
              <div>
                <h3 className="font-sans text-lg font-semibold">{step.title}</h3>
                <p className="mt-2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <BookingLink />
      </section>

      <section id="reviews" className="relative bg-ink py-12 text-cream md:py-16" aria-labelledby="reviews-heading">
        <WaveDivider mirrored />
        <div className="page-container">
          <div className="grid items-center justify-between gap-y-6 md:grid-cols-[56%_38%]">
            <div>
              <h2 id="reviews-heading" className="eyebrow font-sans text-base text-marigold">
                <CrownMark className="w-8" />
                In their own words
              </h2>
              <figure className="mt-6">
                <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.4]">“{featured.quote}”</blockquote>
                <figcaption className="mt-5 text-base text-mist">{featured.who}</figcaption>
              </figure>
            </div>
            <figure className="border-t border-line/40 pt-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <blockquote className="text-[19px] leading-relaxed">“{secondQuote.quote}”</blockquote>
              <figcaption className="mt-3 text-[15px] font-medium text-marigold">{secondQuote.who}</figcaption>
            </figure>
          </div>
          <div className="mt-9 grid gap-x-14 gap-y-6 md:grid-cols-2">
            {gridQuotes.map(({ quote, who }) => (
              <figure key={quote} className="border-t border-line/40 pt-5">
                <blockquote className="max-w-[68ch] text-[17px] leading-relaxed">“{quote}”</blockquote>
                <figcaption className="mt-3 text-[15px] font-medium text-marigold">{who}</figcaption>
              </figure>
            ))}
            {crown.facebookReviewsUrl !== "#" && (
              <a className="text-link self-center justify-self-start hover:text-marigold focus-visible:outline-marigold"
                href={crown.facebookReviewsUrl}>More reviews on Facebook <Arrow /></a>
            )}
          </div>
        </div>
      </section>

      <section id="booklets" aria-labelledby="booklets-title" className="page-container grid items-start gap-8 py-12 md:py-16 lg:grid-cols-[40%_54%] lg:justify-between lg:gap-0">
        <div className="space-y-5">
          <h2 id="booklets-title">Booklets and lessons</h2>
          <SectionLink href="/workbooks" aria-label="View Crown workbooks" className="block"><WorkbookDisplay /></SectionLink>
          <p className="max-w-lg text-lg">Browse by subject and exam board to see what each topic covers. You can order a single lesson or a whole unit without joining tuition.</p>
          <p className="max-w-lg">Taiwo emails PDFs and posts printed booklets on request. We’ll confirm your order, postage and payment details by email.</p>
          <SectionLink href="/workbooks#catalogue" className="text-link">Browse courses and topics <Arrow /></SectionLink>
        </div>
        <WorkbookOrderForm />
      </section>

      <section id="consultation" className="page-container chapter items-center">
        <h2>Talk to Taiwo</h2>
        <div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <BookingLink />
            <a className="text-link" href={`mailto:${crown.email}`}>{crown.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
