import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/crown/arrow";
import { Availability, BookingLink } from "@/components/crown/booking-link";
import { DiagnosticExample } from "@/components/crown/diagnostic-example";
import { StageExplorer } from "@/components/crown/stage-explorer";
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
  const [featured, ...otherTestimonials] = testimonials;
  return (
    <div className="page-container">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd)} />
      <section aria-labelledby="intro-title" className="mx-auto grid max-w-[620px] items-center justify-between gap-y-8 pb-8 pt-9 min-[851px]:max-w-none min-[851px]:grid-cols-[49%_47%] min-[851px]:py-[clamp(3.25rem,5vw,5rem)]">
        <div>
          <p className="eyebrow text-[15px] lg:text-lg">GCSE &amp; IGCSE Science and Maths</p>
          <h1 id="intro-title" className="-ml-[.04em] mb-[.38em] mt-[.34em] text-[clamp(2.125rem,11.7vw,5rem)] min-[851px]:text-[clamp(2.875rem,5.65vw,5rem)]">
            Where did the<br />marks go?
          </h1>
          <p className="max-w-[24em] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-normal">
            Your child might know the physics and still lose marks on the maths.
            I mark their work by hand to see exactly where they got stuck.
          </p>
          <Link href="#about-taiwo" className="group my-6 flex w-fit items-center gap-3 lg:mb-9 lg:mt-8 lg:gap-4">
            <Image src={editorialImages.portrait.src} alt="" width={132} height={150} priority
              className="h-[65px] w-14 object-cover lg:h-[75px] lg:w-[66px]" />
            <span>
              <strong className="text-[17px] font-semibold group-hover:underline lg:text-[19px]">Taiwo Adeyemi</strong>
              <span className="block text-[13px] text-ink-muted lg:text-[15px]">
                Qualified teacher · 12+ years in UK schools<br />Live online tuition · Years 7–11
              </span>
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 lg:gap-x-6">
            <BookingLink />
            <Link className="text-link text-[15px] sm:text-base" href="#programmes">Tuition fees</Link>
          </div>
          <Availability />
        </div>
        <DiagnosticExample />
      </section>

      <section className="chapter" id="method">
        <h2>What I’d teach next</h2>
        <div className="space-y-4 text-lg md:text-xl">
          <p>The first two lines tell me this pupil knows the equation and where the numbers go.
            I’d ask them to read the second line aloud. “Two lots of what make twelve?”</p>
          <p>If they can answer that, we can put the division back into symbols. Then I’d try a different equation to see whether they can do it on their own.</p>
        </div>
      </section>

      <section id="about-taiwo" className="chapter items-center">
        <Image src={editorialImages.portrait.src} alt={editorialImages.portrait.alt} width={800} height={800} sizes="(min-width: 1024px) 34vw, 90vw"
          className="aspect-[5/4] w-full object-cover object-[50%_25%] lg:aspect-square" />
        <div className="space-y-5 text-lg">
          <p className="eyebrow text-base">Meet your teacher</p>
          <h2>Taiwo Adeyemi</h2>
          <blockquote className="max-w-[29em] border-l-[3px] border-marigold pl-5 font-display text-xl leading-relaxed md:text-2xl">
            “Crown started at home, raising my own GCSE boys. Ability was rarely the problem. Structure was.”
          </blockquote>
          <p>I’m a secondary school teacher and former Head of Department. I’ve spent over 12 years teaching in UK schools. At Crown I teach Biology, Chemistry, Physics and Maths, and write the booklets my pupils use between lessons.</p>
          <p className="text-base text-ink-muted">Founder and Director of Learning · NPQML and NPQSL · Enhanced DBS checked</p>
        </div>
      </section>

      <section id="programmes" className="chapter">
        <div>
          <h2>Tuition &amp; fees</h2>
          <p className="mt-5 max-w-sm text-lg">Three live, 45-minute lessons each week. We can split them between Science and Maths.</p>
        </div>
        <div>
          <div className="divide-y divide-line border-b border-line">
            {plans.map((plan) => (
              <article key={plan.name} className="py-6 first:pt-0">
                <div className="flex justify-between gap-5 text-xl font-medium">
                  <h3 className="font-sans text-xl font-medium">
                    {plan.name}
                    <span className="mt-1 block text-base font-normal text-ink-muted">{plan.tag}</span>
                  </h3>
                  <p className="shrink-0 text-right tabular-nums">
                    {plan.price}
                    <span className="mt-1 block text-base font-normal text-ink-muted">per month</span>
                  </p>
                </div>
                <p className="mt-3 text-base text-ink-muted">{plan.bestFor}</p>
                <ul className="mt-4 grid gap-x-8 gap-y-2 text-base sm:grid-cols-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-6">
            <h3 className="font-sans text-lg font-medium">Included in both</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-2 text-base sm:grid-cols-2">
              {includedInBoth.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-petrol" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <details className="mt-5 border-y border-line py-4">
            <summary className="cursor-pointer font-medium">Independent support and waiting list</summary>
            <p className="mt-3">For pupils who study at home, we provide a personalised plan, Crown booklets and guidance with work such as mock papers. {crown.independentSupportPrice}.</p>
            <Link href="/consultation" className="text-link">Join the waiting list <Arrow /></Link>
          </details>
        </div>
      </section>

      <section id="how-it-works" className="chapter">
        <div>
          <h2>How we start</h2>
          <Link href="/consultation#diagnostic" className="text-link mt-3">What the assessment covers <Arrow /></Link>
        </div>
        <div className="space-y-5 text-lg">
          <p>We start with a free 25-minute call about your child. If you decide to go ahead, a hand-marked assessment costs £150 for Science or Maths and £250 for both.</p>
          <p>You’ll get the marked papers and a written report. We’ll discuss the results with you and your child, recommend a programme and confirm availability before you enrol.</p>
          <BookingLink />
        </div>
      </section>

      <section id="courses" className="chapter">
        <h2>Subjects &amp; exam boards</h2>
        <StageExplorer />
      </section>

      <section id="reviews" className="grid items-center gap-8 border-t border-ink py-10 md:py-16 lg:grid-cols-[53%_40%] lg:justify-between">
        <div>
          <h2 className="eyebrow font-sans text-base">In their own words</h2>
          <figure className="my-6">
            <blockquote className="font-display text-2xl leading-snug md:text-[2rem] md:leading-[1.4]">“{featured.quote}”</blockquote>
            <figcaption className="mt-5 text-ink-muted">{featured.who}</figcaption>
          </figure>
          <details className="border-t border-line pt-4">
            <summary className="cursor-pointer font-medium">More reviews from families</summary>
            {otherTestimonials.map(({ quote, who }) => (
              <figure key={quote} className="mt-5 border-t border-line pt-5">
                <blockquote>“{quote}”</blockquote>
                <figcaption className="mt-2 text-sm text-ink-muted">{who}</figcaption>
              </figure>
            ))}
          </details>
          {crown.facebookReviewsUrl !== "#" && <a className="text-link" href={crown.facebookReviewsUrl}>Reviews on Facebook <Arrow /></a>}
        </div>
        <Image src={editorialImages.teaching.src} alt={editorialImages.teaching.alt} width={800} height={680} className="w-full" sizes="(min-width: 1024px) 38vw, 90vw" />
      </section>

      <section id="booklets" className="grid items-center gap-8 border-t border-ink py-10 md:py-16 lg:grid-cols-[50%_43%] lg:justify-between">
        <Link href={crown.bookletsOrderUrl} aria-label="Browse Crown workbooks"><WorkbookDisplay /></Link>
        <div className="space-y-5">
          <h2>Crown topic workbooks</h2>
          <p className="text-lg">Choose the topic your child needs to practise. Each printed workbook has 40 full-colour A4 pages of exam-style questions and answers. You can order them without joining tuition.</p>
          <p className="text-lg font-medium">£{SINGLE_PRICE} each or {MAX_BUNDLE} for £{BUNDLE_PRICES[MAX_BUNDLE]}</p>
          <Link href={crown.bookletsOrderUrl} className="text-link">Browse workbooks <Arrow /></Link>
        </div>
      </section>

      <section id="consultation" className="chapter items-center">
        <h2>Talk to Taiwo</h2>
        <div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <BookingLink />
            <a className="text-link" href={`mailto:${crown.email}`}>{crown.email}</a>
          </div>
          <Availability />
        </div>
      </section>
    </div>
  );
}
