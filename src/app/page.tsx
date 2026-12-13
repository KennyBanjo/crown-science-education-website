import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownDots, CrownMark } from "@/components/crown/crown-mark";
import { CrownPillars } from "@/components/crown/crown-pillars";
import { StageExplorer } from "@/components/crown/stage-explorer";
import { WaveDivider } from "@/components/crown/wave-divider";
import { BUNDLE_PRICES, MAX_BUNDLE, SINGLE_PRICE } from "@/lib/workbooks";
import { ImageReveal, RevealGroup, RevealItem } from "@/components/motion/motion-kit";
import { crown } from "@/lib/constants";
import { cardHover } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { jsonLdScript, organizationJsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "GCSE & IGCSE Science and Maths Tuition Online | Crown Science Education",
  description:
    "Diagnostic-led GCSE and IGCSE Science and Maths tuition for Years 7–11. Small groups and one-to-one, taught live online across the UK by an experienced qualified teacher.",
  path: "/",
});

const methodNotes = [
  {
    title: "We never guess.",
    body: "A diagnostic assessment comes before any teaching.",
  },
  {
    title: "We keep the pen in their hand.",
    body: "Thinking, writing and solving, with homework every day.",
  },
  {
    title: "We work with parents.",
    body: "Honest feedback and a written report after every lesson.",
  },
];

const heroFacts = [
  { label: "Taiwo Adeyemi", body: "Qualified teacher, 12+ years in UK schools" },
  { label: "Exam boards", body: "AQA, Pearson Edexcel and OCR" },
  { label: "Diagnostic first", body: "Hand-marked assessment before teaching" },
];

const rhythm = [
  { when: "Every lesson", what: "Written report" },
  { when: "Half-termly", what: "Progress report" },
  { when: "Termly", what: "Progress review" },
];

const enrolmentSteps = [
  {
    title: "Book a consultation",
    body: "A free 25-minute call to talk through your child’s progress, subjects and goals.",
  },
  {
    title: "Diagnostic assessment",
    note: "From £150",
    body: "Your child completes a paid diagnostic assessment in Science, Maths or both.",
  },
  {
    title: "Results and recommendation",
    body: "Your child’s work is marked by hand by a qualified teacher. You receive a written report and a results consultation with the programme we recommend.",
  },
  {
    title: "Enrol and begin",
    body: "Places are confirmed after the diagnostic and are limited. Your child starts one-to-one tuition, small-group tuition or independent support.",
  },
];

const sessionSplitNote =
  "Sessions can be split across Science and Maths, for example two Maths and one Science each week. The split is agreed after the diagnostic and reviewed at every progress review.";

const programmes = [
  {
    name: "Momentum",
    tag: "Small group",
    price: "£250",
    summary: "Best for pupils building consistency and confidence over time.",
    features: [
      "3 sessions weekly, 45 minutes each",
      "Maximum 5 students per group",
      "Taught by our founder, a qualified teacher with over 12 years’ experience",
      "Strong recall through repetition and structure",
    ],
    note: sessionSplitNote,
    cta: "Enquire about Momentum",
    featured: false,
  },
  {
    name: "Progress Accelerator",
    tag: "One-to-one",
    price: "£495",
    summary: "Best for pupils needing rapid improvement or exam-focused intervention.",
    features: [
      "3 sessions weekly, 45 minutes each",
      "Fully personalised one-to-one teaching",
      "Targeted gap closure",
      "Focused exam preparation",
    ],
    note: sessionSplitNote,
    cta: "Book a consultation",
    featured: true,
  },
  {
    name: "Independent support",
    tag: "Independent",
    price: crown.independentSupportPrice,
    summary: "For driven, motivated students who can work independently.",
    features: [
      "A personalised plan",
      "Crown booklets and resources to follow it at home",
      "Our guidance when needed, such as reviewing mock papers",
    ],
    note: null,
    cta: "Join the waiting list",
    featured: false,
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

const credentials = [
  "Qualified secondary teacher",
  "12+ years in UK schools",
  "Former Head of Department",
  "NPQML and NPQSL",
  "GCSE Science and Maths",
  "Enhanced DBS checked",
];

export default function Home() {
  const [featured, ...otherTestimonials] = testimonials;

  return (
    <div className="bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd)} />
      {/* Hero */}
      <section className="page-container pb-16 pt-10 md:pb-20 md:pt-14" aria-labelledby="intro-title">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Stagger className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-mist px-4 py-1.5 text-[13px] font-semibold leading-[18px] text-petrol">
              <CrownMark className="h-3.5 w-4 text-[#D99B38]" strokeWidth={4} dotRadius={3.5} />
              Years 7–11 · GCSE &amp; IGCSE Science + Maths
            </span>
            <h1 id="intro-title" className="text-balance text-ink">
              Science and Maths, taught with <span className="italic text-petrol">calm rigour.</span>
            </h1>
            <p className="lead max-w-xl text-pretty">
              Diagnostic-led programmes for GCSE and IGCSE Science and Maths,
              with Science support from Year 7. One-to-one or small groups,
              taught live online across the UK.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button size="lg" className="group gap-2.5" asChild>
                <Link href="/consultation">
                  <span>Book a consultation</span>
                  <CrownDots />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#programmes">Explore programmes</Link>
              </Button>
            </div>
            <dl className="grid grid-cols-1 gap-4 border-t border-line/60 pt-5 sm:grid-cols-3">
              {heroFacts.map((fact) => (
                <div key={fact.label} className="space-y-0.5">
                  <dt className="text-[13px] font-semibold leading-[18px] text-petrol">{fact.label}</dt>
                  <dd className="text-[15px] leading-6 text-ink-muted">{fact.body}</dd>
                </div>
              ))}
            </dl>
          </Stagger>
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-3xl border border-line/70 bg-[#F1EDEF] shadow-lg">
              <ImageReveal className="relative">
                <Image
                  src="/images/lead-tutor.png"
                  alt="Taiwo Adeyemi, founder and Director of Learning at Crown Science Education"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </ImageReveal>
            </div>
            <dl className="grid grid-cols-3 gap-3 rounded-2xl border border-line/70 bg-white p-4 text-center">
              {rhythm.map((item, index) => (
                <div key={item.when} className={cn("space-y-0.5", index === 1 && "border-x border-line/60")}>
                  <dt className="text-[13px] font-semibold leading-[18px] text-petrol">{item.when}</dt>
                  <dd className="text-[13px] leading-[18px] text-ink-muted">{item.what}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* The Crown method */}
      <WaveDivider />
      <section id="method" className="bg-ink-soft pb-16 pt-8 text-[#F4EFF2] md:pb-20 md:pt-12" aria-labelledby="method-title">
        <Reveal className="page-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">The Crown method</p>
            <h2 id="method-title" className="text-balance text-[#F4EFF2]">
              We don&rsquo;t wait for Year 11 to find the gaps.
            </h2>
            <p className="text-[17px] leading-[27px] text-ink-faint">
              Some students need a plan. Some need structure at home. Some need
              accountability. Some need support long before their GCSEs.{" "}
              <span className="font-semibold text-marigold">We find out which, and act early.</span>
            </p>
            <p className="text-[17px] leading-[27px] text-ink-faint">
              This is not casual tutoring. It is structured, exam-focused
              Science and Maths teaching with clear standards, and formal
              assessments every term.
            </p>
          </div>
          <div className="lg:col-span-7">
            <CrownPillars>
              <RevealGroup as="ul" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {methodNotes.map((note) => (
                  <RevealItem as="li" key={note.title} className="space-y-1">
                    <p className="text-[13px] font-semibold leading-[18px] text-[#F4EFF2]">{note.title}</p>
                    <p className="text-[13px] leading-5 text-ink-faint">{note.body}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </CrownPillars>
          </div>
        </Reveal>
      </section>
      <WaveDivider direction="up" />

      {/* Courses by stage */}
      <section id="courses" className="page-container py-16 md:py-20" aria-labelledby="subjects-title">
        <Reveal>
          <StageExplorer />
        </Reveal>
      </section>

      {/* How enrolment works */}
      <section id="how-it-works" className="page-container pb-16 md:pb-20" aria-labelledby="enrolment-title">
        <Reveal className="space-y-10 rounded-3xl bg-mist p-7 md:p-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl space-y-3">
              <p className="eyebrow">How enrolment works</p>
              <h2 id="enrolment-title" className="text-ink">
                A clear, four-step path to the right programme.
              </h2>
            </div>
            <Button variant="secondary" className="shrink-0 gap-2" asChild>
              <Link href="/consultation">
                Book your initial consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <RevealGroup as="ol" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {enrolmentSteps.map((step, index) => (
              <RevealItem as="li" lift key={step.title} className={cn("space-y-2.5 rounded-2xl border border-line/70 bg-white p-6 hover:border-petrol/40", cardHover)}>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-petrol text-[13px] font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="font-sans text-[19px] font-semibold leading-[26px] text-ink">{step.title}</h3>
                {step.note && <p className="text-[13px] font-semibold leading-[18px] text-petrol">{step.note}</p>}
                <p className="text-[15px] leading-6 text-ink-muted">{step.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>
      </section>

      {/* Programmes */}
      <section id="programmes" className="border-y border-line/60 bg-white py-16 md:py-20" aria-labelledby="programmes-title">
        <Reveal className="page-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Programmes</p>
            <h2 id="programmes-title" className="text-ink">
              Three routes to progress, in Science and Maths.
            </h2>
            <p className="lead">
              Both tuition programmes include full access to resources, parent
              support and termly reviews.
            </p>
          </div>

          <RevealGroup className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {programmes.map((programme) => (
              <RevealItem
                lift
                key={programme.name}
                className={cn(
                  "flex flex-col justify-between gap-8 rounded-3xl p-8",
                  cardHover,
                  programme.featured ? "bg-ink-soft text-[#F4EFF2] shadow-md" : "border border-line/80 bg-cream hover:border-petrol/40"
                )}
              >
                <div className="space-y-4">
                  <span
                    className={cn(
                      "inline-block rounded-full px-3 py-1 text-[13px] font-semibold",
                      programme.featured ? "bg-marigold text-[#291800]" : "bg-mist text-petrol"
                    )}
                  >
                    {programme.tag}
                  </span>
                  <h3 className={cn("font-sans text-[24px] font-semibold leading-[32px]", programme.featured ? "text-[#F4EFF2]" : "text-ink")}>
                    {programme.name}
                  </h3>
                  <p
                    className={cn(
                      "font-display",
                      programme.price.startsWith("£") ? "text-[28px] leading-9" : "text-xl leading-8",
                      programme.featured ? "text-marigold" : "text-petrol"
                    )}
                  >
                    {programme.price}
                    {programme.price.startsWith("£") && (
                      <span className={cn("ml-1 font-sans text-[15px]", programme.featured ? "text-ink-faint" : "text-ink-muted")}>
                        /month
                      </span>
                    )}
                  </p>
                  <p className={cn("text-[17px] leading-[27px]", programme.featured ? "text-ink-faint" : "text-ink-muted")}>
                    {programme.summary}
                  </p>
                  <ul className={cn("space-y-2.5 pt-2 text-[15px] leading-6", programme.featured ? "text-ink-faint" : "text-ink-muted")}>
                    {programme.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={cn("mt-0.5 h-[18px] w-[18px] shrink-0", programme.featured ? "text-marigold" : "text-petrol")}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {programme.note && (
                    <p className={cn("text-[13px] leading-5", programme.featured ? "text-ink-faint/80" : "text-ink-muted")}>
                      {programme.note}
                    </p>
                  )}
                </div>
                <Button variant={programme.featured ? "default" : "outline"} asChild>
                  <Link href="/consultation">{programme.cta}</Link>
                </Button>
              </RevealItem>
            ))}
          </RevealGroup>

          <p className="text-[15px] font-semibold leading-6 text-ink">
            Places are confirmed after the diagnostic assessment. Maths groups
            are kept deliberately small, so places are limited.
          </p>

          <div className="grid grid-cols-1 gap-8 border-t border-line/60 pt-10 md:grid-cols-2">
            <div className="space-y-4">
              <p className="eyebrow">Included in both tuition programmes</p>
              <ul className="space-y-2 text-[15px] leading-6 text-ink-muted">
                <li>Curriculum-aligned planning</li>
                <li>A written report after every lesson, plus half-termly progress reports</li>
                <li>Every programme begins with a three-month plan and a set review date</li>
                <li>Digital resources, walkthroughs and a family learning hub</li>
                <li>Parent support Monday to Saturday</li>
              </ul>
            </div>
            <div className="space-y-4">
              <p className="eyebrow">Expected outcomes</p>
              <ul className="space-y-2 text-[15px] leading-6 text-ink-muted">
                <li>Strong knowledge recall</li>
                <li>Increased exam confidence</li>
                <li>Clear progress toward Grade 7 to Grade 9</li>
                <li>Better independent study habits</li>
              </ul>
            </div>
          </div>

          {/* Workbooks strip */}
          <div
            id="booklets"
            className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-marigold-dim/60 bg-butter/70 p-7 md:p-9 lg:grid-cols-12"
          >
            <Link
              href={crown.bookletsOrderUrl}
              tabIndex={-1}
              aria-hidden="true"
              className="group overflow-hidden rounded-2xl border border-line/50 lg:col-span-4"
            >
              <Image
                src="/images/workbooks/aqa-gcse-biology-cover.png"
                alt=""
                width={1600}
                height={820}
                className="h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
                sizes="(max-width: 1024px) 100vw, 360px"
              />
            </Link>
            <div className="space-y-2 lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#624000]">Study resources</p>
              <h3 id="booklets-title" className="font-sans text-[22px] font-semibold leading-[30px] text-ink">
                Crown topic workbooks
              </h3>
              <p className="text-[15px] leading-6 text-ink-muted">
                Printed 40-page topic workbooks for GCSE and IGCSE Science and
                Maths, with exam-style questions and full answers. £{SINGLE_PRICE}{" "}
                each, or {MAX_BUNDLE} for £{BUNDLE_PRICES[MAX_BUNDLE]}. Available
                without tuition.
              </p>
            </div>
            <div className="flex lg:col-span-3 lg:justify-end">
              <Button variant="secondary" size="lg" className="gap-2" asChild>
                <Link href={crown.bookletsOrderUrl}>
                  Browse workbooks
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Reviews */}
      <section id="reviews" className="page-container py-16 md:py-20" aria-labelledby="reviews-title">
        <Reveal className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="eyebrow">Reviews</p>
              <h2 id="reviews-title" className="text-ink">
                What families notice.
              </h2>
            </div>
            <figure className="space-y-4 rounded-3xl bg-ink-soft p-7 md:p-8">
              <CrownMark className="h-6 w-8 text-marigold" />
              <blockquote className="font-display text-[1.5rem] leading-[1.35] text-[#F4EFF2]">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="text-[13px] font-semibold leading-[18px] text-marigold">— {featured.who}</figcaption>
            </figure>
            <Link
              href={crown.facebookReviewsUrl}
              className="inline-flex min-h-11 items-center text-[15px] font-semibold text-petrol underline-offset-4 hover:underline"
            >
              Read more parent reviews on Facebook &rarr;
            </Link>
          </div>
          <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:pt-14">
            {otherTestimonials.map((testimonial) => (
              <RevealItem
                as="figure"
                lift
                key={testimonial.quote}
                className={cn("flex flex-col justify-between gap-4 rounded-2xl border border-line/70 bg-white p-6 hover:border-petrol/40", cardHover)}
              >
                <blockquote className="text-[15px] leading-6 text-ink">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption className="text-[13px] font-medium leading-[18px] text-ink-muted">— {testimonial.who}</figcaption>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>
      </section>

      {/* About Taiwo + consultation */}
      <WaveDivider />
      <section id="about-taiwo" className="bg-ink-soft pb-16 pt-8 text-[#F4EFF2] md:pb-24 md:pt-12" aria-labelledby="tutor-title">
        <Reveal className="page-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">Your tutor</p>
              <h2 id="tutor-title" className="text-[#F4EFF2]">
                Taiwo Adeyemi
              </h2>
              <p className="text-[17px] font-semibold leading-[26px] text-marigold">
                Founder and Director of Learning
              </p>
            </div>
            <p className="text-[17px] leading-[27px] text-ink-faint">
              A current secondary school teacher and middle leader with over 12
              years in UK schools, supporting thousands of pupils in GCSE
              Physics, Chemistry and Biology. Taiwo also teaches GCSE Maths,
              with experience of private Maths tuition including 11+
              preparation.
            </p>
            <p className="text-[17px] leading-[27px] text-ink-faint">
              Her teaching is warm, structured and grounded in cognitive
              science. As a former Head of Department, she writes the concise
              revision materials and personalised booklets every Crown student
              uses.
            </p>
            <figure className="space-y-2 border-l-2 border-marigold pl-5">
              <blockquote className="font-display text-[1.375rem] leading-[1.4] text-[#F4EFF2]">
                Crown started at home, raising my own GCSE boys. Ability was
                rarely the problem. <span className="text-marigold">Structure was.</span>
              </blockquote>
              <figcaption className="text-[15px] leading-6 text-ink-faint">
                &ldquo;Every child deserves to be taught as if they were my own.&rdquo;
              </figcaption>
            </figure>
            <ul className="flex flex-wrap gap-x-5 gap-y-2.5 border-t border-line/20 pt-5">
              {credentials.map((credential) => (
                <li key={credential} className="flex items-center gap-2 text-[13px] font-medium leading-[18px] text-ink-faint">
                  <BadgeCheck className="h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                  {credential}
                </li>
              ))}
            </ul>
          </div>

          <div id="consultation" className="scroll-mt-28 lg:col-span-6">
            <div className="space-y-6 rounded-3xl bg-cream p-7 text-ink shadow-xl md:p-9">
              <div className="space-y-3">
                <p className="eyebrow">Book a consultation</p>
                <h3 className="font-display text-[1.75rem] leading-9 text-ink">
                  Start with a free 25-minute call.
                </h3>
              </div>
              <RevealGroup as="ol" className="space-y-4">
                {enrolmentSteps.slice(0, 3).map((step, index) => (
                  <RevealItem as="li" key={step.title} className="flex gap-3.5">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist text-[13px] font-semibold text-petrol">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold leading-6 text-ink">
                        {step.title}
                        {step.note && <span className="ml-2 text-[13px] text-petrol">{step.note}</span>}
                      </p>
                      <p className="text-[15px] leading-6 text-ink-muted">{step.body}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
              <p className="flex items-center gap-2.5 rounded-xl bg-mist px-4 py-3 text-[15px] leading-6 text-petrol">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                There is no obligation. Places are limited.
              </p>
              <Button size="lg" className="group w-full gap-2.5" asChild>
                <Link href="/consultation">
                  <span>Book a free 25-minute consultation</span>
                  <CrownDots />
                </Link>
              </Button>
              <p className="text-center text-[15px] leading-6 text-ink-muted">
                Prefer email? Write to{" "}
                <a href={`mailto:${crown.email}`} className="font-semibold text-petrol underline-offset-4 hover:underline">
                  {crown.email}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
