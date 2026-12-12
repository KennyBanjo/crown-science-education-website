import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { CrownDots, CrownMark } from "@/components/crown/crown-mark";
import { CrownPillars } from "@/components/crown/crown-pillars";
import { crown } from "@/lib/constants";
import { cn } from "@/lib/utils";

const principles = [
  {
    title: "We never guess.",
    body: "Every student starts with a diagnostic assessment in the subject they need, so we know exactly where marks are being lost before teaching begins.",
  },
  {
    title: "We tell the truth.",
    body: "Parents get clear, honest feedback on where their child stands, what is realistic and what needs consistent work.",
  },
  {
    title: "We build lasting progress.",
    body: "Recall, explanation, guided practice, independent questions. Knowledge is revisited until it holds under exam pressure.",
  },
  {
    title: "We keep the pen in their hand.",
    body: "Students learn by thinking, writing and solving, with personalised homework every day through the Crown learning app.",
  },
  {
    title: "We work with parents.",
    body: "A written report after every lesson, half-termly progress reports and termly reviews keep home and tutoring aligned.",
  },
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
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="page-container pb-16 pt-12 md:pb-20 md:pt-16" aria-labelledby="intro-title">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Stagger className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-mist px-4 py-1.5 text-[13px] font-medium leading-[18px] text-petrol">
              <CrownMark className="h-3.5 w-4 text-[#D99B38]" strokeWidth={4} dotRadius={3.5} />
              GCSE &amp; IGCSE Science + Maths · Diagnostic-led programmes
            </span>
            <h1 id="intro-title" className="text-ink">
              Science and Maths, taught with calm rigour.
            </h1>
            <p className="lead max-w-2xl">
              Diagnostic-led programmes for GCSE and IGCSE Science and Maths,
              with Science support from Year 7. One-to-one or small groups,
              taught live online across the UK.
            </p>
            <p className="text-[17px] leading-[27px] text-ink">
              Led by <span className="font-semibold">Taiwo Adeyemi</span>, a
              qualified teacher with over 12 years in UK schools.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button size="lg" className="group gap-2.5" asChild>
                <Link href="/consultation">
                  <span>Book a consultation</span>
                  <CrownDots />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#how-it-works">How enrolment works</Link>
              </Button>
            </div>
            <p className="text-[13px] leading-[18px] text-ink-muted">
              Every place begins with a free 25-minute consultation and a
              diagnostic assessment.
            </p>
          </Stagger>
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-[#F1EDEF]">
              <Image
                src="/images/lead-tutor.png"
                alt="Taiwo Adeyemi, founder and Director of Learning at Crown Science Education"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Opening statement */}
      <section className="bg-ink-soft py-16 md:py-20">
        <Reveal className="mx-auto w-full max-w-[940px] space-y-5 px-5 text-center md:px-8">
          <p className="font-display text-[1.75rem] leading-9 text-[#F4EFF2] md:text-[2.375rem] md:leading-[46px]">
            We don&rsquo;t wait for Year 11 to find the gaps. Some students
            need a plan. Some need structure at home. Some need accountability.
            Some need support long before their GCSEs.
          </p>
          <p className="font-display text-[1.75rem] leading-9 text-marigold md:text-[2.375rem] md:leading-[46px]">
            We find out which, and act early.
          </p>
        </Reveal>
      </section>

      {/* The Crown method */}
      <section id="method" className="page-container py-16 md:py-20" aria-labelledby="method-title">
        <Reveal>
          <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="eyebrow">The Crown method</p>
              <h2 id="method-title" className="text-ink">
                Five principles that guide every lesson.
              </h2>
            </div>
            <div className="flex items-end lg:col-span-7">
              <p className="lead">
                This is not casual tutoring. It is structured, exam-focused
                Science and Maths teaching with clear standards, and formal
                assessments every term.
              </p>
            </div>
          </div>
          <CrownPillars />
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <li
                key={principle.title}
                className={cn(
                  "space-y-3 rounded-3xl border border-line bg-white p-7",
                  index === principles.length - 1 && "md:col-span-2 lg:col-span-2"
                )}
              >
                <span className="text-sm font-semibold tracking-[0.08em] text-petrol tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-ink">{principle.title}</h3>
                <p className="text-[17px] leading-[27px] text-ink-muted">{principle.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* How enrolment works */}
      <section id="how-it-works" className="page-container pb-16 md:pb-20" aria-labelledby="enrolment-title">
        <Reveal className="space-y-10 rounded-3xl bg-mist p-7 md:p-12">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">How enrolment works</p>
            <h2 id="enrolment-title" className="text-ink">
              A clear, four-step path to the right programme.
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {enrolmentSteps.map((step, index) => (
              <li key={step.title} className="space-y-3 rounded-2xl border border-line bg-white p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-petrol-soft text-[13px] font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="font-sans text-[19px] font-semibold leading-[26px] text-ink">
                  {step.title}
                </h3>
                {step.note && (
                  <p className="text-[13px] font-semibold leading-[18px] text-petrol">{step.note}</p>
                )}
                <p className="text-[15px] leading-6 text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/consultation">Book your initial consultation</Link>
          </Button>
        </Reveal>
      </section>

      {/* Learning journey */}
      <section id="journey" className="page-container pb-16 md:pb-20" aria-labelledby="journey-title">
        <Reveal>
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="eyebrow">Learning journey</p>
            <h2 id="journey-title" className="text-ink">
              Support tailored to each stage.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4 rounded-3xl border border-line bg-white p-8">
              <span className="inline-block rounded-full bg-butter px-3.5 py-1 text-[13px] font-semibold text-[#291800]">
                Key Stage 3
              </span>
              <h3 className="text-[26px] leading-[34px] text-ink">Years 7–9 foundations</h3>
              <p className="text-[17px] leading-[27px] text-ink-muted">
                We focus on scientific literacy, curiosity and core concepts in
                biology, chemistry and physics. Pupils learn how to explain ideas
                clearly, using accurate terminology and structured reasoning.
              </p>
            </div>
            <div className="space-y-4 rounded-3xl border border-line bg-white p-8">
              <span className="inline-block rounded-full bg-mist px-3.5 py-1 text-[13px] font-semibold text-petrol">
                Key Stage 4
              </span>
              <h3 className="text-[26px] leading-[34px] text-ink">GCSE and IGCSE preparation</h3>
              <p className="text-[17px] leading-[27px] text-ink-muted">
                Science (Biology, Chemistry, Physics, Combined) and Maths.
                Specification coverage, exam technique and extended responses,
                with revision habits that stay steady through the exam season.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Programmes */}
      <section
        id="programmes"
        className="border-y border-line bg-white py-16 md:py-20"
        aria-labelledby="programmes-title"
      >
        <Reveal className="page-container">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="eyebrow">Programmes</p>
            <h2 id="programmes-title" className="text-ink">
              Three routes to progress, in Science and Maths.
            </h2>
            <p className="lead">
              Both tuition programmes include full access to resources, parent
              support and termly reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {programmes.map((programme) => (
              <div
                key={programme.name}
                className={cn(
                  "flex flex-col justify-between gap-8 rounded-3xl p-8",
                  programme.featured
                    ? "bg-ink-soft text-[#F4EFF2]"
                    : "border border-line bg-cream"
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
                  <h3 className={cn("text-[26px] leading-[34px]", programme.featured ? "text-[#F4EFF2]" : "text-ink")}>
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
                  <ul className={cn("space-y-3 pt-2 text-[15px] leading-6", programme.featured ? "text-ink-faint" : "text-ink-muted")}>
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
              </div>
            ))}
          </div>

          <p className="mt-8 text-[15px] font-semibold leading-6 text-ink">
            Places are confirmed after the diagnostic assessment. Maths groups
            are kept deliberately small, so places are limited.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-line pt-10 md:grid-cols-2">
            <div className="space-y-4">
              <p className="eyebrow">Included in both tuition programmes</p>
              <ul className="space-y-2 text-[15px] leading-6 text-ink-muted">
                <li>Curriculum-aligned planning</li>
                <li>A written report after every lesson, plus half-termly progress reports</li>
                <li>Digital resources and walkthroughs</li>
                <li>Termly progress reviews</li>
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
        </Reveal>
      </section>

      {/* Keeping you informed + courses */}
      <section id="courses" className="page-container py-16 md:py-20" aria-label="Parent updates and exam boards">
        <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div id="keeping-you-informed" className="space-y-4 rounded-3xl bg-mist p-8">
            <p className="eyebrow">Parent partnership</p>
            <h2 className="text-[1.75rem] leading-9 text-ink md:text-[1.75rem] md:leading-9">
              Keeping you informed
            </h2>
            <ul className="space-y-2 text-[17px] leading-[27px] text-ink-muted">
              <li>A written report after every lesson.</li>
              <li>Half-termly progress reports.</li>
              <li>Every programme begins with a three-month plan and a set review date.</li>
              <li>Shared targets and notes in the family learning hub.</li>
              <li>Parent support Monday to Saturday.</li>
            </ul>
          </div>
          <div className="space-y-4 rounded-3xl border border-line bg-white p-8">
            <p className="eyebrow">Specifications</p>
            <h2 className="text-[1.75rem] leading-9 text-ink md:text-[1.75rem] md:leading-9">
              Courses and exam boards
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-[15px] font-semibold text-ink">Science</p>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-6 text-ink-muted">
                  <li>GCSE Triple Science (AQA)</li>
                  <li>GCSE Combined Science Trilogy (AQA)</li>
                  <li>IGCSE Science, Single and Double Award (Pearson Edexcel)</li>
                </ul>
              </div>
              <div>
                <p className="text-[15px] font-semibold text-ink">Maths</p>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-6 text-ink-muted">
                  <li>GCSE Maths (Pearson Edexcel and OCR)</li>
                  <li>IGCSE Maths (Pearson Edexcel)</li>
                </ul>
              </div>
            </div>
            <p className="text-[15px] leading-6 text-ink-muted">All taught live online across the UK.</p>
          </div>
        </Reveal>
      </section>

      {/* Booklets */}
      <section id="booklets" className="page-container pb-16 md:pb-20" aria-labelledby="booklets-title">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-butter p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#624000]">Study resources</p>
            <h2 id="booklets-title" className="text-[1.75rem] leading-9 text-ink md:text-[1.75rem] md:leading-9">
              Crown GCSE Booklets
            </h2>
            <p className="text-[17px] leading-[27px] text-ink-muted">
              Printed 40-page topic booklets for GCSE Science and Maths, mapped
              to the topics your child is studying at school this term.
              Available without tuition.
            </p>
          </div>
          <Button variant="secondary" className="shrink-0" asChild>
            <Link href={crown.bookletsOrderUrl}>Order booklets</Link>
          </Button>
        </Reveal>
      </section>

      {/* Reviews */}
      <section id="reviews" className="page-container pb-16 md:pb-20" aria-labelledby="reviews-title">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-3">
              <p className="eyebrow">Reviews</p>
              <h2 id="reviews-title" className="text-ink">
                What families notice.
              </h2>
            </div>
            <Link
              href={crown.facebookReviewsUrl}
              className="text-[15px] font-semibold text-petrol underline-offset-4 hover:underline"
            >
              Read more parent reviews on Facebook &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.quote}
                className="flex flex-col justify-between gap-5 rounded-3xl border border-line bg-white p-7"
              >
                <blockquote className="text-[17px] leading-[27px] text-ink">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="text-[13px] font-medium leading-[18px] text-ink-muted">
                  — {testimonial.who}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Why Crown exists */}
      <section id="why-crown" className="mx-auto w-full max-w-[900px] px-5 pb-16 text-center md:px-8 md:pb-20" aria-labelledby="why-crown-title">
        <Reveal className="space-y-5">
          <h2 id="why-crown-title" className="sr-only">Why Crown exists</h2>
          <p className="font-display text-[1.75rem] leading-9 text-ink md:text-[2.375rem] md:leading-[46px]">
            Crown started at home, raising my own GCSE boys. Ability was rarely
            the problem.{" "}
            <span className="rounded-lg bg-butter px-2 py-0.5 [box-decoration-break:clone]">
              Structure was.
            </span>
          </p>
          <p className="text-[17px] leading-[27px] text-ink-muted">
            &ldquo;Every child deserves to be taught as if they were my own.&rdquo;
            &nbsp;— Taiwo Adeyemi
          </p>
        </Reveal>
      </section>

      {/* Tutor */}
      <section id="about-taiwo" className="page-container pb-16 md:pb-20" aria-labelledby="tutor-title">
        <Reveal className="rounded-3xl border border-line bg-white p-7 md:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F1EDEF]">
                <Image
                  src="/images/lead-tutor.png"
                  alt="Taiwo Adeyemi, Director of Learning"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-2">
                <p className="eyebrow">Your tutor</p>
                <h2 id="tutor-title" className="text-ink">Taiwo Adeyemi</h2>
                <p className="text-[19px] font-semibold leading-[26px] text-petrol">
                  Founder and Director of Learning
                </p>
              </div>
              <p className="text-[17px] leading-[27px] text-ink-muted">
                A current secondary school teacher and middle leader with over
                12 years in UK schools, supporting thousands of pupils in GCSE
                Physics, Chemistry and Biology. Taiwo also teaches GCSE Maths,
                with experience of private Maths tuition including 11+
                preparation.
              </p>
              <p className="text-[17px] leading-[27px] text-ink-muted">
                Her teaching is warm, structured and grounded in cognitive
                science. As a former Head of Department, she writes the concise
                revision materials and personalised booklets every Crown student
                uses. And she is a mum of GCSE boys.
              </p>
              <ul className="flex flex-wrap gap-2.5 pt-2">
                {credentials.map((credential) => (
                  <li
                    key={credential}
                    className="rounded-xl border border-line bg-cream px-3.5 py-2 text-[13px] font-medium leading-[18px] text-ink"
                  >
                    {credential}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section id="consultation" className="page-container pb-16 md:pb-20" aria-labelledby="consultation-title">
        <Reveal className="relative isolate space-y-6 overflow-hidden rounded-3xl bg-ink-soft p-8 text-center md:p-14">
          <CrownMark
            className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-48 w-64 -rotate-12 select-none text-[#EEB45B]/10"
            strokeWidth={2.5}
            dotRadius={3}
          />
          <div className="relative flex justify-center">
            <CrownMark className="h-8 w-10 text-[#EEB45B]" />
          </div>
          <h2 id="consultation-title" className="text-[#F4EFF2] md:text-[2.625rem] md:leading-[50px]">
            Book a consultation.
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-[1.6] text-ink-faint md:text-xl">
            Start with a free 25-minute call about your child&rsquo;s progress
            and goals. We then arrange a diagnostic assessment in Science,
            Maths or both, and recommend the right programme based on the
            results. There is no obligation.
          </p>
          <div className="pt-2">
            <Button size="lg" asChild>
              <Link href="/consultation">Book a free 25-minute consultation</Link>
            </Button>
          </div>
          <p className="text-[15px] leading-6 text-ink-faint">
            Prefer email? Write to{" "}
            <a href={`mailto:${crown.email}`} className="font-semibold text-marigold underline-offset-4 hover:underline">
              {crown.email}
            </a>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
