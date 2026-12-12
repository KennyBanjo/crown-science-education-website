import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Stagger } from "@/components/motion/stagger";
import { SectionDividerLine } from "@/components/motion/section-divider-line";
import { crown } from "@/lib/constants";

const principles = [
  "We never guess.",
  "We tell the truth.",
  "We build lasting progress.",
  "We keep the pen in their hand.",
  "We work with parents.",
];

const enrolmentSteps = [
  {
    title: "Book a consultation",
    body: "A free 25-minute call to talk through your child’s progress, subjects and goals.",
  },
  {
    title: "Diagnostic assessment",
    body: "Your child completes a paid diagnostic assessment in Science, Maths or both.",
    note: "From £150",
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
  "Sessions can be split across Science and Maths, for example two Maths and one Science each week. The split is agreed after the diagnostic assessment and reviewed at every progress review.";

export default function Home() {
  return (
    <div className="bg-background">
      <section className="section relative overflow-hidden" aria-labelledby="intro-title">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(245,147,50,0.04),transparent)] pointer-events-none" aria-hidden="true" />
        <div className="page-container relative">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
            <Stagger className="space-y-6">
              <p className="eyebrow">Crown Science Education</p>
              <h1 id="intro-title" className="text-balance">
                Science and Maths, taught with calm rigour.
              </h1>
              <div className="h-px w-20 bg-border" aria-hidden="true" />
              <p className="lead">
                Diagnostic-led programmes for GCSE and IGCSE Science and Maths,
                with Science support from Year 7. One-to-one or small groups,
                online across the UK.
              </p>
              <p className="text-muted-foreground">
                All teaching follows the Crown academic framework. Expectations
                are high and they are consistent.
              </p>
              <p className="text-muted-foreground">
                This is not casual tutoring. It is structured, exam-focused
                Science and Maths teaching with clear standards.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Button size="lg" asChild>
                  <Link href="/consultation">Book a consultation</Link>
                </Button>
                <Link
                  href={crown.portalUrl}
                  className="link-underline text-sm text-muted-foreground hover:text-foreground"
                >
                  Portal login
                </Link>
              </div>
              <p className="text-sm text-foreground">
                <span className="font-medium">
                  Science and Maths: next places open February half term 2027.
                </span>{" "}
                <span className="text-muted-foreground">
                  Places are limited, so{" "}
                  <Link
                    href="/consultation"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    join the waiting list
                  </Link>
                  .
                </span>
              </p>
              <div className="space-y-3 border-l border-border pl-6 text-sm text-muted-foreground">
                <p className="eyebrow">
                  Practice notes
                </p>
                <p>
                  One tutor, consistent guidance from the first assessment to
                  exam season. All sessions are taught live online, so students
                  can join from anywhere in the UK. Families use a secure
                  learning hub / student portal to keep shared targets and
                  notes in one calm place.
                </p>
              </div>
            </Stagger>
            <Reveal>
              <figure className="space-y-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-border bg-muted">
                  <Image
                    src="/images/hero-student.webp"
                    alt="Student studying at home"
                    fill
                    className="object-cover saturate-75 contrast-90 brightness-95"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                  <div
                    className="absolute inset-0 bg-background/20"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="text-sm text-muted-foreground">
                  Focused study supported by a calm, structured tutor.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="method"
        className="section section-divider"
        aria-labelledby="method-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <p className="max-w-3xl font-display text-xl leading-relaxed text-foreground sm:text-2xl">
              We don&rsquo;t wait for Year 11 to find the gaps. Some students
              need a plan. Some need structure at home. Some need
              accountability. Some need support long before their GCSEs. We
              find out which, and act early.
            </p>
            <div className="mt-12 grid gap-12 border-t border-border pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="space-y-5">
                <p className="eyebrow">The Crown method</p>
                <h2 id="method-title">Structure, expectations, outcomes.</h2>
                <p className="lead">
                  Every student starts with a diagnostic assessment in the
                  subject they need. It shows exactly where marks are being
                  lost, so we can place them on the right programme from the
                  first session.
                </p>
              </div>
              <div className="divide-y divide-border">
                <div className="py-8">
                  <p className="text-sm font-medium tracking-wide text-muted-foreground">
                    Structure
                  </p>
                  <p className="mt-3 text-muted-foreground">
                    Recall, explanation, guided practice, independent
                    questions.
                  </p>
                </div>
                <div className="py-8">
                  <p className="text-sm font-medium tracking-wide text-muted-foreground">
                    Expectations
                  </p>
                  <p className="mt-3 text-muted-foreground">
                    Personalised homework every day, submitted through the
                    Crown learning app. Formal assessments every term.
                  </p>
                </div>
                <div className="py-8">
                  <p className="text-sm font-medium tracking-wide text-muted-foreground">
                    Outcomes
                  </p>
                  <p className="mt-3 text-muted-foreground">
                    High expectations, always, and a commitment to building
                    self-regulated learners.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-5">
              <p className="eyebrow">Our principles</p>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {principles.map((principle, index) => (
                  <li
                    key={principle}
                    className="rounded-md border border-border bg-card p-5"
                  >
                    <span className="font-display text-sm text-muted-foreground tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-foreground">{principle}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="enrolment"
        className="section section-divider"
        aria-labelledby="enrolment-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="space-y-5 max-w-2xl">
              <p className="eyebrow">How enrolment works</p>
              <h2 id="enrolment-title">Four steps to the right programme.</h2>
            </div>
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {enrolmentSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="space-y-3 rounded-md border border-border bg-card p-6"
                >
                  <span className="font-display text-3xl text-crown-gold-500 tabular-nums">
                    {index + 1}
                  </span>
                  <h3 className="text-lg">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.body}</p>
                  {step.note && (
                    <p className="text-sm font-medium text-foreground">
                      {step.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/consultation">Book a consultation</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="journey"
        className="section section-divider"
        aria-labelledby="journey-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="space-y-6">
              <p className="eyebrow">Learning journey</p>
              <h2 id="journey-title">Guidance for each stage.</h2>
            </div>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div className="space-y-4 border-t border-border pt-6">
                <h3>Years 7–9 foundations</h3>
                <p className="text-muted-foreground">
                  We focus on scientific literacy, curiosity, and core concepts in
                  biology, chemistry, and physics. Pupils learn how to explain
                  ideas clearly, using accurate terminology and structured
                  reasoning.
                </p>
              </div>
              <div className="space-y-4 border-t border-border pt-6">
                <h3>GCSE and IGCSE preparation</h3>
                <p className="text-muted-foreground">
                  Science (Biology, Chemistry, Physics, Combined) and Maths.
                  Specification coverage, exam technique and revision habits.
                  We diagnose gaps, practise extended responses, and build
                  revision habits that remain steady through the exam season.
                </p>
              </div>
            </div>

            <div
              id="courses"
              className="mt-12 rounded-md border border-border bg-card p-6 sm:p-8"
            >
              <h3 className="text-lg">Courses and exam boards</h3>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium tracking-wide text-muted-foreground">
                    Science
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-foreground">
                    <li>GCSE Triple Science (AQA)</li>
                    <li>GCSE Combined Science Trilogy (AQA)</li>
                    <li>IGCSE Science, Single and Double Award (Pearson Edexcel)</li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium tracking-wide text-muted-foreground">
                    Maths
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-foreground">
                    <li>GCSE Maths (Pearson Edexcel and OCR)</li>
                    <li>IGCSE Maths (Pearson Edexcel)</li>
                  </ul>
                </div>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                All taught live online across the UK.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="progress"
        className="section section-divider"
        aria-labelledby="progress-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="space-y-5">
                <p className="eyebrow">Progress & communication</p>
                <h2 id="progress-title">Visible progress, calm accountability.</h2>
                <p className="lead">
                  Parents receive clear, timely updates without data overload.
                  Pupils know what is expected, and each term has a clear sense of
                  direction.
                </p>
              </div>
              <div className="space-y-5 text-muted-foreground">
                <div className="border-t border-border pt-5">
                  A written report after every lesson, plus half-termly
                  progress reports, focusing on understanding rather than just
                  grades.
                </div>
                <div className="border-t border-border pt-5">
                  Every programme begins with an initial three-month programme
                  plan and a set date to review progress.
                </div>
                <div className="border-t border-border pt-5">
                  Goals are agreed together so pupils stay accountable and know
                  exactly what to practise between lessons.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="why-crown"
        className="section section-divider"
        aria-labelledby="why-crown-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="max-w-3xl space-y-5">
              <p className="eyebrow">Why Crown exists</p>
              <h2 id="why-crown-title" className="sr-only">
                Why Crown exists
              </h2>
              <p className="font-display text-xl leading-relaxed text-foreground sm:text-2xl">
                Every child deserves to be taught as if they were my own.
              </p>
              <p className="lead">
                Crown exists to give every child the structure, honesty and
                expert teaching they need to become independent learners. It
                started at home, raising my own GCSE boys. Ability was rarely
                the problem. Structure was.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="tutor"
        className="section section-divider"
        aria-labelledby="tutor-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <figure className="space-y-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md border border-border bg-muted">
                  <Image
                    src="/images/lead-tutor.png"
                    alt="Taiwo Adeyemi, founder and Director of Learning"
                    fill
                    className="object-cover saturate-90 contrast-95"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                </div>
                <figcaption className="text-sm text-muted-foreground">
                  Founder and lead practitioner, Crown Science Education.
                </figcaption>
              </figure>
              <div className="space-y-5">
                <p className="eyebrow">Your tutor</p>
                <h2 id="tutor-title">An experienced teacher, guiding every step.</h2>
                <p className="lead">
                  I am a qualified science teacher with more than a decade in the
                  classroom, supporting thousands of pupils in GCSE Physics,
                  Chemistry, and Biology.
                </p>
                <div className="divide-y divide-border">
                  <div className="py-6">
                    <p className="text-sm font-medium tracking-wide text-muted-foreground">
                      Teaching approach
                    </p>
                    <p className="mt-3 text-muted-foreground">
                      My teaching is warm, structured, and grounded in cognitive
                      science. Retrieval practice and guided questioning keep
                      pupils focused and motivated. I also teach GCSE Maths,
                      alongside experience of private Maths tuition including
                      11+ preparation.
                    </p>
                  </div>
                  <div className="py-6">
                    <p className="text-sm font-medium tracking-wide text-muted-foreground">
                      Curriculum leadership
                    </p>
                    <p className="mt-3 text-muted-foreground">
                      As a former head of department, I create concise revision
                      materials and personalised booklets aligned to GCSE
                      specifications.
                    </p>
                  </div>
                  <div className="py-6">
                    <p className="text-sm font-medium tracking-wide text-muted-foreground">
                      Professional standing
                    </p>
                    <p className="mt-3 text-muted-foreground">
                      <span className="text-foreground">
                        Taiwo Adeyemi, Director of Learning.
                      </span>{" "}
                      Current secondary school teacher and middle leader, with
                      over 12 years in UK schools. Former Head of Department.
                      NPQML and NPQSL. Teaches GCSE Science and Maths.
                      Enhanced DBS checked. A mum of GCSE boys.
                    </p>
                  </div>
                  <div className="py-6">
                    <p className="text-sm font-medium tracking-wide text-muted-foreground">
                      Session format
                    </p>
                    <p className="mt-3 text-muted-foreground">
                      Online 1:1 and small group sessions balance explanation,
                      practice, and precise feedback so pupils leave with a clear
                      next step.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="testimonials"
        className="section section-divider"
        aria-labelledby="testimonials-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="space-y-6">
              <p className="eyebrow">Testimonials</p>
              <h2 id="testimonials-title">What families notice.</h2>
            </div>
            <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
              <figure className="mb-5 break-inside-avoid rounded-lg bg-muted/50 p-6">
                <span className="block font-display text-4xl leading-none text-crown-gold-200 select-none" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 text-foreground">
                  Working with her each week brought calm to science lessons. The
                  focus on vocabulary and explanation made everything click.
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  Parent of Year 8 pupil, Islington
                </figcaption>
              </figure>
              <figure className="mb-5 break-inside-avoid rounded-lg bg-muted/50 p-6">
                <span className="block font-display text-4xl leading-none text-crown-gold-200 select-none" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 text-foreground">
                  Her tutoring is structured but kind. I know exactly what to
                  revise each week and my confidence in GCSE papers has grown.
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  GCSE student, Hertfordshire
                </figcaption>
              </figure>
              <figure className="mb-5 break-inside-avoid rounded-lg bg-muted/50 p-6">
                <span className="block font-display text-4xl leading-none text-crown-gold-200 select-none" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 text-foreground">
                  The portal makes everything simple. We can see what was covered,
                  what to practise next, and the resources in one place. It&rsquo;s taken
                  away the back-and-forth and helped us stay consistent between lessons.
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  Parent of Year 10 pupil, London
                </figcaption>
              </figure>
              <figure className="mb-5 break-inside-avoid rounded-lg bg-muted/50 p-6">
                <span className="block font-display text-4xl leading-none text-crown-gold-200 select-none" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 text-foreground">
                  My daughter went from dreading chemistry to genuinely enjoying
                  it. The patient, methodical approach made all the difference.
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  Parent of Year 9 pupil, Manchester
                </figcaption>
              </figure>
              <figure className="mb-5 break-inside-avoid rounded-lg bg-muted/50 p-6">
                <span className="block font-display text-4xl leading-none text-crown-gold-200 select-none" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 text-lg text-foreground">
                  I improved from a grade 4 to a grade 7 in physics. The exam
                  technique sessions were especially helpful for longer questions.
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  GCSE student, Birmingham
                </figcaption>
              </figure>
              <figure className="mb-5 break-inside-avoid rounded-lg bg-muted/50 p-6">
                <span className="block font-display text-4xl leading-none text-crown-gold-200 select-none" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 text-foreground">
                  Having everything in the student portal keeps me organised. I know
                  exactly what I&rsquo;m working on each week, and I can rewatch the videos
                  and redo the questions before the next lesson.
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  GCSE student, Hertfordshire
                </figcaption>
              </figure>
            </div>
            <p className="mt-6 text-sm">
              <Link
                href={crown.facebookReviewsUrl}
                className="link-underline text-muted-foreground hover:text-foreground"
              >
                Read more parent reviews on Facebook
              </Link>
            </p>
          </div>
        </Reveal>
      </section>

      <section
        id="pricing"
        className="section section-divider"
        aria-labelledby="pricing-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="space-y-5 max-w-2xl">
              <p className="eyebrow">Programmes</p>
              <h2 id="pricing-title">Three routes to progress, in Science and Maths.</h2>
              <p className="lead">
                Choose the route that fits your child&rsquo;s needs. Both tuition
                programmes include full access to resources, parent support, and
                termly reviews.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="space-y-5 rounded-md border border-border bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-warm-md hover:border-border/80">
                <div>
                  <span className="inline-block rounded-sm bg-muted px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
                    Group programme
                  </span>
                  <h3 className="mt-4">Momentum</h3>
                </div>
                <p className="font-display text-4xl tracking-tight tabular-nums">
                  £250<span className="text-sm font-sans text-muted-foreground/60 ml-1">/month</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Best for pupils building consistency and confidence over time.
                </p>
                <div className="h-px w-full bg-border" aria-hidden="true" />
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>3 sessions weekly</li>
                  <li>45 minutes each session</li>
                  <li>Maximum 5 students per group</li>
                  <li>
                    Taught by our founder, a qualified teacher with over 12
                    years&rsquo; experience
                  </li>
                  <li>Strong recall through repetition and structure</li>
                </ul>
                <p className="text-sm text-muted-foreground">{sessionSplitNote}</p>
              </div>

              <div className="space-y-5 rounded-md border border-primary/20 bg-gradient-to-b from-primary/[0.04] to-card p-6 ring-1 ring-primary/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-crown-lg hover:border-primary/30 hover:ring-primary/15">
                <div>
                  <span className="inline-block rounded-sm bg-primary/10 px-3 py-1.5 text-xs font-medium tracking-wide text-primary-800">
                    One-to-one
                  </span>
                  <h3 className="mt-4">Progress Accelerator</h3>
                </div>
                <p className="font-display text-4xl tracking-tight tabular-nums">
                  £495<span className="text-sm font-sans text-muted-foreground/60 ml-1">/month</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Best for pupils needing rapid improvement or exam-focused intervention.
                </p>
                <div className="h-px w-full bg-border" aria-hidden="true" />
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>3 sessions weekly</li>
                  <li>45 minutes each session</li>
                  <li>Fully personalised teaching</li>
                  <li>Targeted gap closure and focused exam preparation</li>
                </ul>
                <p className="text-sm text-muted-foreground">{sessionSplitNote}</p>
              </div>

              <div className="space-y-5 rounded-md border border-border bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-warm-md hover:border-border/80">
                <div>
                  <span className="inline-block rounded-sm bg-muted px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
                    Independent
                  </span>
                  <h3 className="mt-4">Independent support</h3>
                </div>
                <p className="font-display text-2xl tracking-tight">
                  {crown.independentSupportPrice}
                </p>
                <p className="text-sm text-muted-foreground">
                  For driven, motivated students who can work independently.
                </p>
                <div className="h-px w-full bg-border" aria-hidden="true" />
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>A personalised plan</li>
                  <li>Crown booklets and resources to follow it at home</li>
                  <li>Our guidance when needed, such as reviewing mock papers</li>
                </ul>
              </div>
            </div>

            <p className="mt-6 text-sm font-medium text-foreground">
              Places are confirmed after the diagnostic assessment. Maths groups
              are kept deliberately small, so places are limited.
            </p>

            <div className="mt-10 grid gap-8 border-t border-border pt-10 lg:grid-cols-2">
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wide text-muted-foreground">
                  Included in both tuition programmes
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Curriculum-aligned planning</li>
                  <li>A written report after every lesson, plus half-termly progress reports</li>
                  <li>Digital resources and walkthroughs</li>
                  <li>Termly progress reviews</li>
                  <li>Parent support Monday to Saturday</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wide text-muted-foreground">
                  Expected outcomes
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Strong knowledge recall</li>
                  <li>Increased exam confidence</li>
                  <li>Clear progress toward Grade 7 to Grade 9</li>
                  <li>Better independent study habits</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div
                id="keeping-you-informed"
                className="space-y-4 rounded-md border border-border bg-card p-6"
              >
                <h3 className="text-lg">Keeping you informed</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>A written report after every lesson.</li>
                  <li>Half-termly progress reports.</li>
                  <li>Shared targets and notes in the family learning hub.</li>
                  <li>Parent support Monday to Saturday.</li>
                </ul>
              </div>
              <div
                id="booklets"
                className="flex flex-col items-start gap-4 rounded-md border border-border bg-card p-6"
              >
                <h3 className="text-lg">Crown GCSE Booklets</h3>
                <p className="text-sm text-muted-foreground">
                  Printed 40-page topic booklets for GCSE Science and Maths,
                  mapped to the topics your child is studying at school this
                  term. Available without tuition.
                </p>
                <Button variant="outline" asChild className="mt-auto">
                  <Link href={crown.bookletsOrderUrl}>Order booklets</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="consultation"
        className="section section-divider"
        aria-labelledby="consultation-title"
      >
        <SectionDividerLine />
        <Reveal>
          <div className="page-container">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-4">
                <p className="eyebrow">Consultation</p>
                <h2 id="consultation-title">Book a consultation.</h2>
                <p className="lead">
                  Start with a free 25-minute call about your child&rsquo;s
                  progress and goals. We then arrange a diagnostic assessment in
                  Science, Maths or both, and recommend the right programme
                  based on the results.
                </p>
                <p className="text-sm text-muted-foreground">
                  There is no obligation following the consultation.
                </p>
              </div>
              <Button size="lg" asChild>
                <Link href="/consultation">Book a consultation</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Prefer to start by email? Write to{" "}
              <a
                href={`mailto:${crown.email}`}
                className="link-underline text-foreground"
              >
                {crown.email}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
