import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
import { BUNDLE_PRICES, MAX_BUNDLE, SINGLE_PRICE } from "@/lib/workbooks";
import { jsonLdScript, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GCSE & IGCSE Science and Maths Tuition Online | Crown Science Education",
  description:
    "Diagnostic-led GCSE and IGCSE Science and Maths tuition for Years 7–11. Small groups and one-to-one, taught live online across the UK by an experienced qualified teacher.",
  path: "/",
});

const plans = [
  {
    name: "Small group",
    tag: "Momentum · up to five pupils",
    price: "£250",
    bestFor: "Best for pupils building consistency and confidence over time.",
    features: [
      "Three live lessons a week, 45 minutes each",
      "No more than five pupils in a group",
      "Taught by Taiwo, a qualified teacher with over 12 years’ experience",
      "Strong recall through repetition and structure",
    ],
  },
  {
    name: "One-to-one",
    tag: "Progress Accelerator · individual lessons",
    price: "£495",
    bestFor: "Best for pupils who need rapid improvement or exam-focused help.",
    features: [
      "Three live lessons a week, 45 minutes each",
      "Fully personalised one-to-one teaching",
      "Targeted work on the gaps the assessment finds",
      "Focused exam preparation",
    ],
  },
];

const includedInBoth = [
  "A three-month plan with a set review date",
  "Teaching planned to your child’s exam board",
  "A written report after every lesson",
  "A half-termly progress report and a review each term",
  "Daily homework, digital resources and walkthroughs in the family portal",
  "Parent support Monday to Saturday",
];

const steps = [
  {
    title: "Book a consultation",
    body: "A free 25-minute call to talk through your child’s progress, subjects and goals.",
  },
  {
    title: "Diagnostic assessment",
    body: "If you decide to go ahead, a hand-marked assessment costs £150 for Science or Maths and £250 for both.",
  },
  {
    title: "Results and recommendation",
    body: "You’ll get the marked papers and a written report. We’ll discuss the results with you and your child and recommend a programme.",
  },
  {
    title: "Enrol and begin",
    body: "We’ll confirm availability before you enrol. Your child starts one-to-one tuition, small-group tuition or independent support.",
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
            <Image src={editorialImages.portrait.src} alt="" width={132} height={150} priority
              className="h-[65px] w-14 object-cover lg:h-[75px] lg:w-[66px]" />
            <span>
              <strong className="text-[17px] font-semibold group-hover:underline lg:text-[19px]">Taiwo Adeyemi</strong>
              <span className="block text-balance text-[15px] text-ink-muted">
                Qualified teacher · <span className="inline-block">12+ years in UK schools</span><br />Live online tuition · Years 7–11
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

      <section id="about-taiwo" className="page-container chapter items-center border-t-0">
        <Image src={editorialImages.portrait.src} alt={editorialImages.portrait.alt} width={800} height={800} sizes="(min-width: 1024px) 34vw, 90vw"
          className="aspect-[5/4] w-full object-cover object-[50%_25%] lg:aspect-square" />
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

      <section id="programmes" className="bg-mist py-12 md:py-16" aria-labelledby="fees-heading">
        <div className="page-container">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
            <h2 id="fees-heading" className="text-[clamp(2rem,4vw,3.25rem)]">Tuition &amp; fees</h2>
            <p className="max-w-md text-lg">Three live, 45-minute lessons each week. We can split them between Science and Maths.</p>
          </div>
          <div className="grid gap-x-16 border-y border-ink/25 md:grid-cols-2">
            {plans.map((plan) => (
              <article key={plan.name} className="border-ink/20 py-7 first:border-b md:row-span-3 md:grid md:grid-rows-subgrid md:first:border-0">
                <div className="flex justify-between gap-4">
                  <h3 className="text-2xl lg:text-3xl">
                    {plan.name}
                    <span className="mt-2 block font-sans text-base text-ink-muted">{plan.tag}</span>
                  </h3>
                  <p className="shrink-0 text-right font-display text-2xl tabular-nums lg:text-3xl">
                    {plan.price}
                    <span className="mt-2 block font-sans text-base text-ink-muted">per month</span>
                  </p>
                </div>
                <p className="mt-5 text-balance text-lg font-medium">{plan.bestFor}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-ink">
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="grid gap-5 py-7 lg:grid-cols-[24%_1fr]">
            <h3>Included in both</h3>
            <ul className="grid list-disc gap-x-10 gap-y-2 pl-5 marker:text-ink sm:grid-cols-2">
              {includedInBoth.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <details className="border-t border-ink/25 pt-2">
            <summary className="min-h-11 cursor-pointer py-3 font-medium">Independent support and waiting list</summary>
            <p className="max-w-2xl">For pupils who study at home, we provide a personalised plan, Crown booklets and guidance with work such as mock papers. {crown.independentSupportPrice}.</p>
            <Link href="/consultation" className="text-link">Join the waiting list <Arrow /></Link>
          </details>
        </div>
      </section>

      <section id="how-it-works" className="page-container py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2>How we start</h2>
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

      <section id="courses" className="page-container chapter">
        <h2>Subjects &amp; exam boards</h2>
        <StageExplorer />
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

      <section id="booklets" className="page-container grid items-center gap-8 py-10 md:py-16 lg:grid-cols-[50%_43%] lg:justify-between">
        <Link href={crown.bookletsOrderUrl} aria-label="Browse Crown workbooks"><WorkbookDisplay /></Link>
        <div className="space-y-5">
          <h2>Crown topic workbooks</h2>
          <p className="text-lg">Choose the topic your child needs to practise. Each printed workbook has 40 full-colour A4 pages of exam-style questions and answers. You can order them without joining tuition.</p>
          <p className="text-lg font-medium">£{SINGLE_PRICE} each or {MAX_BUNDLE} for £{BUNDLE_PRICES[MAX_BUNDLE]}</p>
          <Link href={crown.bookletsOrderUrl} className="text-link">Browse workbooks <Arrow /></Link>
        </div>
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
