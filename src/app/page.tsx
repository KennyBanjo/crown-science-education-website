import type { Metadata } from "next";
import Image from "next/image";
import { SectionLink } from "@/components/layout/section-link";
import { Arrow } from "@/components/crown/arrow";
import { BookingLink } from "@/components/crown/booking-link";
import { SolidCrown } from "@/components/crown/crown-mark";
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
      "My daughter went from dreading chemistry to genuinely enjoying it. The patient, methodical approach made all the difference.",
    who: "Parent of Year 9 pupil, Manchester",
  },
  {
    quote:
      "I improved from a grade 4 to a grade 7 in physics. The exam technique sessions were especially helpful for longer questions.",
    who: "GCSE student, Birmingham",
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
  const [featured, secondQuote, ...gridQuotes] = testimonials;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd)} />
      <section aria-labelledby="intro-title" className="relative bg-marigold">
        <div className="page-container grid gap-y-5 pb-16 pt-7 max-md:max-w-[580px] md:grid-cols-[50%_46%] md:justify-between md:gap-y-5 md:pb-[88px] lg:gap-y-7 md:pt-12 lg:pt-14">
          <div>
            <p className="eyebrow text-base sm:text-lg lg:text-xl">
              <SolidCrown className="w-8 lg:w-[38px]" />
              GCSE &amp; IGCSE Science and Maths
            </p>
            <h1 id="intro-title" className="-ml-[.04em] mb-4 mt-3 text-[clamp(2.25rem,11.7vw,4rem)] tracking-[-.025em] md:mb-7 md:mt-5 md:text-[clamp(2.75rem,5.7vw,5.125rem)]">
              Where did the marks go?
            </h1>
            <p className="max-w-[500px] text-[19px] leading-[1.45] lg:text-[clamp(1.25rem,1.6vw,1.375rem)]">
              Your child might know the physics and still lose marks on the maths.
              I mark their work by hand to see exactly where they got stuck.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:gap-x-7">
            <BookingLink />
            <SectionLink className="text-link text-lg font-semibold" href="#programmes">Tuition fees</SectionLink>
          </div>
          <DiagnosticExample />
          <SectionLink href="#about-taiwo" className="group flex w-fit items-center gap-4 md:col-start-1 md:row-start-2">
            <Image src={editorialImages.portrait} alt="" width={76} priority
              className="size-16 rounded-full object-cover object-[50%_30%] lg:size-[76px]" />
            <span>
              <strong className="text-lg font-bold group-hover:underline lg:text-xl">Taiwo Adeyemi</strong>
              <span className="block text-base leading-snug lg:text-lg">
                Qualified teacher · <span className="inline-block">12+ years in UK schools</span><br />Online tuition · Years 7–11
              </span>
            </span>
          </SectionLink>
        </div>
        <WaveDivider />
      </section>

      <CrownPillars />

      <section id="about-taiwo" className="bg-white">
        <div className="page-container grid items-center justify-between gap-y-8 py-12 md:grid-cols-[42%_51%] lg:py-16">
          <Image src={editorialImages.about.src} alt={editorialImages.about.alt}
            sizes="(min-width: 1360px) 502px, (min-width: 768px) 37vw, (min-width: 445px) 400px, 90vw"
            className="aspect-[5/6] h-auto w-full max-w-[400px] justify-self-center object-cover md:max-w-none" />
          <div className="space-y-5 text-lg lg:text-xl">
            <div>
              <p className="eyebrow mb-3"><SolidCrown className="w-9 text-marigold" />Meet your teacher</p>
              <h2 className="text-[clamp(2.25rem,3.9vw,3.5rem)] tracking-[-.02em]">Taiwo Adeyemi</h2>
            </div>
            <blockquote className="text-balance font-display text-[clamp(1.3125rem,1.9vw,1.6875rem)] leading-normal text-banner">
              “Crown started at home, raising my own GCSE boys. Ability was rarely the problem. Structure was.”
            </blockquote>
            <p>I’m a secondary school teacher and former Head of Department. I’ve spent over 12 years teaching in UK schools. At Crown I teach Biology, Chemistry, Physics and Maths, and write the booklets my pupils use between lessons.</p>
            <p className="text-base font-semibold lg:text-lg">Founder and Director of Learning · NPQML and NPQSL · Enhanced DBS checked</p>
          </div>
        </div>
      </section>

      <Programmes />

      <section id="courses" className="bg-white">
        <div className="page-container home-section grid items-center justify-between gap-y-8 md:grid-cols-[47%_47%]">
          <div>
            <h2 className="home-heading mb-6">Programmes by&nbsp;year</h2>
            <StageExplorer />
          </div>
          <Image src={editorialImages.teaching.src} alt={editorialImages.teaching.alt}
            sizes="(min-width: 1360px) 560px, (min-width: 768px) 42vw, 90vw"
            className="aspect-[8/5] h-auto w-full object-cover" />
        </div>
      </section>

      <section id="how-it-works" className="bg-mist">
        <div className="page-container home-section">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="home-heading">How one-to-one tuition starts</h2>
            <SectionLink href="/consultation#diagnostic" className="text-link lg:text-lg">What the assessment covers</SectionLink>
          </div>
          <ol className="my-8 grid gap-6 sm:grid-cols-2 lg:my-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] items-start gap-3 sm:block">
                <span aria-hidden="true" className="font-display text-3xl leading-none text-banner sm:mb-5 sm:block sm:text-5xl">
                  {index + 1}.
                </span>
                <div>
                  <h3 className="font-sans text-xl font-bold lg:text-2xl">{step.title}</h3>
                  <p className="mt-2 text-[17px] lg:text-lg">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <BookingLink />
        </div>
      </section>

      <section id="reviews" className="bg-white" aria-labelledby="reviews-heading">
        <div className="page-container home-section">
          <h2 id="reviews-heading" className="eyebrow font-sans text-xl">
            <SolidCrown className="w-9 text-marigold" />In their own words
          </h2>
          <figure className="mt-6 max-w-[1120px]">
            <blockquote className="text-balance font-display text-[clamp(1.625rem,3.3vw,2.875rem)] leading-[1.32] tracking-[-.02em]">“{featured.quote}”</blockquote>
            <figcaption className="mt-5 font-semibold text-banner lg:text-lg">{featured.who}</figcaption>
          </figure>
          <figure className="mt-8 max-w-[900px] lg:mt-12">
            <blockquote className="font-display text-[clamp(1.3125rem,1.9vw,1.6875rem)] leading-normal">“{secondQuote.quote}”</blockquote>
            <figcaption className="mt-3 font-semibold text-banner lg:text-lg">{secondQuote.who}</figcaption>
          </figure>
          <div className="mt-8 grid gap-x-16 gap-y-7 md:grid-cols-2 lg:mt-12 lg:gap-y-10">
            {gridQuotes.map(({ quote, who }) => (
              <figure key={quote}>
                <blockquote className="text-lg lg:text-xl">“{quote}”</blockquote>
                <figcaption className="mt-3 font-semibold text-banner lg:text-lg">{who}</figcaption>
              </figure>
            ))}
            {crown.facebookReviewsUrl !== "#" && (
              <a className="text-link" href={crown.facebookReviewsUrl}>More reviews on Facebook <Arrow /></a>
            )}
          </div>
        </div>
      </section>

      <section id="booklets" aria-labelledby="booklets-title" className="relative bg-mist">
        <div className="page-container grid items-start justify-between gap-y-9 pb-24 pt-12 lg:grid-cols-[45%_49%] lg:pb-36 lg:pt-20">
          <div className="space-y-5 text-lg lg:text-xl">
            <h2 id="booklets-title" className="home-heading">Booklets and lessons</h2>
            <SectionLink href="/workbooks" aria-label="View Crown workbooks" className="block"><WorkbookDisplay /></SectionLink>
            <p>Browse by subject and exam board to see what each topic covers. You can order a single lesson or a whole unit without joining tuition.</p>
            <p>Taiwo emails PDFs and posts printed booklets on request. We’ll confirm your order, postage and payment details by email.</p>
            <SectionLink href="/workbooks#catalogue" className="inline-flex min-h-12 items-center rounded-lg border-2 border-ink px-4 text-base font-semibold transition-colors hover:bg-ink hover:text-white lg:text-lg">Browse courses and topics</SectionLink>
          </div>
          <WorkbookOrderForm />
        </div>
        <WaveDivider mirrored />
      </section>

      <section id="consultation" className="bg-banner text-white">
        <div className="page-container grid items-center gap-y-7 pb-14 pt-9 md:grid-cols-[53%_47%] lg:pb-20 lg:pt-14">
          <h2 className="text-[clamp(2.5rem,11.8vw,4.5rem)] leading-[1.1] tracking-[-.025em] md:text-[clamp(2.5rem,5.6vw,5rem)]">
            Talk to Taiw<span className="relative inline-block">o<SolidCrown className="absolute bottom-[.68em] left-1/2 w-[.56em] -translate-x-1/2 -rotate-6 text-marigold" /></span>
          </h2>
          <div className="flex flex-col items-start gap-2">
            <BookingLink gold />
            <a className="text-link text-lg font-semibold focus-visible:outline-white" href={`mailto:${crown.email}`}>{crown.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
