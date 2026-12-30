import Image from "next/image";
import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { crown } from "@/lib/constants";
import { commonQuestions, familyReviews, overview } from "@/lib/programmes";
import { SectionLink } from "@/components/layout/section-link";
import { BookingLink, PrimaryLink } from "./booking-link";
import { CrownMark } from "./crown-mark";
import { WaveDivider } from "./wave-divider";
import { Arrow } from "./arrow";

type Illustration = { src: StaticImageData; alt: string };

export function ProgrammeHero({ label, title, image, children }: {
  label: string; title: string; image: Illustration; children: ReactNode;
}) {
  return (
    <section className="relative bg-banner">
      <div className="page-container relative z-10 grid items-end justify-between gap-y-7 pb-[72px] pt-7 max-lg:max-w-[640px] lg:grid-cols-[50%_45%] lg:pt-16">
        <div className="lg:pb-10">
          <p className="flex items-center gap-3 font-semibold sm:text-xl"><CrownMark className="w-12" />{label}</p>
          <h1 className="my-5 text-[clamp(2rem,9vw,4rem)] leading-[1.12] tracking-[-.025em] lg:text-[clamp(2.75rem,4.4vw,4rem)]">{title}</h1>
          <div className="space-y-4 text-lg sm:text-xl">{children}</div>
        </div>
        <Image src={image.src} alt={image.alt} priority sizes="(min-width: 1355px) 537px, (min-width: 1024px) 40vw, (min-width: 712px) 640px, 90vw"
          className="-mb-32 aspect-[8/5] h-auto w-full rotate-[1.6deg] object-cover shadow-[10px_12px_0_rgba(17,17,17,0.18)]" />
      </div>
      <WaveDivider white />
    </section>
  );
}

export function Plans({ plans, home = false }: { plans: typeof overview; home?: boolean }) {
  return (
    <div className="border-b-2 border-ink">
      {plans.map((plan, i) => (
        <article key={plan.title} id={home ? ["structure", "accelerator", "masterclasses"][i] : undefined}
          className="grid items-start justify-between gap-y-4 border-t-2 border-ink py-7 text-lg md:grid-cols-[50%_44%] lg:grid-cols-[28%_35%_29%] lg:py-9">
          <header>
            {plan.featured && <p className="mb-3 w-fit bg-marigold px-3 py-1 font-bold">{home ? "Start here" : "Recommended"}</p>}
            <h3 className="text-[clamp(1.55rem,2.2vw,2rem)] leading-tight">{plan.title}</h3>
            {home && <p className="mt-3 font-semibold">{plan.label}</p>}
          </header>
          <div className="space-y-2 md:col-start-1 lg:col-start-2 lg:row-start-1">
            {!home && <p className="font-bold">{plan.label}</p>}
            {plan.details.map(detail => <p key={detail} className="leading-normal">{detail}</p>)}
            <p className="leading-normal">{plan.description}</p>
          </div>
          <div className="space-y-3 md:col-start-2 md:row-span-2 md:row-start-1 lg:col-start-3 lg:row-span-1">
            <p className="font-display text-2xl leading-tight tabular-nums">{plan.price}</p>
            {plan.note && <p className="leading-normal">{plan.note}</p>}
            <SectionLink className="text-link font-semibold" href={plan.href}>{plan.link} <Arrow /></SectionLink>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Programmes() {
  return (
    <section id="programmes" className="bg-mist">
      <div className="page-container home-section">
        <h2 className="home-heading">Choose the right programme.</h2>
        <p className="mb-8 mt-4 max-w-[60ch] text-lg sm:text-xl">Begin with independent study. Choose one-to-one if your child needs a teacher every week.</p>
        <Plans plans={overview} home />
        <p id="foundations" className="mt-5 text-lg">Is your child in Year 7 or 8?{" "}
          <SectionLink className="text-link font-semibold" href="/masterclasses#foundations">See Foundations <Arrow /></SectionLink>
        </p>
      </div>
    </section>
  );
}

export function Reviews({ reviews = familyReviews, home = false }: { reviews?: typeof familyReviews; home?: boolean }) {
  const [featured, ...others] = reviews;
  return (
    <section id="reviews" className="page-container home-section">
      <h2 className="eyebrow font-sans text-xl"><CrownMark className="w-12" />
        {home ? "What families notice." : "What families say about our teaching."}
      </h2>
      {!home && <p className="mt-2 text-lg">From families Taiwo has taught.</p>}
      <figure className="mt-6 max-w-[1120px]">
        <blockquote className="text-balance font-display text-[clamp(1.625rem,3.3vw,2.875rem)] leading-[1.32] tracking-[-.02em]">“{featured.quote}”</blockquote>
        <figcaption className="mt-5 font-semibold lg:text-lg">{featured.who}</figcaption>
      </figure>
      <div className="mt-8 grid gap-x-16 gap-y-7 md:grid-cols-2 lg:mt-12">
        {others.map(({ quote, who }) => (
          <figure key={who}>
            <blockquote className="text-lg lg:text-xl">“{quote}”</blockquote>
            <figcaption className="mt-3 font-semibold lg:text-lg">{who}</figcaption>
          </figure>
        ))}
      </div>
      {crown.facebookReviewsUrl !== "#" && <a className="text-link mt-6" href={crown.facebookReviewsUrl}>More reviews <Arrow /></a>}
    </section>
  );
}

type Point = { title: string; body: string };

export function Steps({ title, items, intro }: { title: string; items: Point[]; intro?: string }) {
  return (
    <section className="bg-mist">
      <div className="page-container home-section">
        <h2 className="home-heading">{title}</h2>
        {intro && <p className="mt-4 text-xl">{intro}</p>}
        <ol className={`mt-8 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:gap-8 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {items.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] items-start gap-3 sm:block">
              <span aria-hidden="true" className="font-display text-3xl leading-none sm:mb-5 sm:block sm:text-5xl">{index + 1}.</span>
              <div>
                <h3 className="font-sans text-xl font-bold lg:text-2xl">{step.title}</h3>
                <p className="mt-2 text-[17px] lg:text-lg">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FeatureList({ title, items, children }: { title: string; items: (Point | string)[]; children?: ReactNode }) {
  return (
    <section className="page-container home-section grid items-start justify-between gap-y-6 lg:grid-cols-[38%_55%]">
      <div className="space-y-5 text-lg">
        <h2 className="home-heading">{title}</h2>
        {children}
      </div>
      <ul className="divide-y divide-logo-teal border-y border-logo-teal text-lg sm:text-xl">
        {items.map(item => typeof item === "string" ? (
          <li key={item} className="py-4">{item}</li>
        ) : (
          <li key={item.title} className="space-y-2 py-5">
            <h3 className="text-2xl">{item.title}</h3>
            <p className="leading-normal">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Questions({ questions }: { questions: typeof commonQuestions }) {
  return (
    <section className="page-container home-section border-t-2 border-ink">
      <h2 className="home-heading mb-7">Questions parents ask.</h2>
      {[...questions, ...commonQuestions].map(({ question, answer }) => (
        <details key={question} className="group border-b border-logo-teal">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold hover:underline sm:text-xl [&::-webkit-details-marker]:hidden">
            {question}<span className="text-3xl font-normal group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="max-w-[68ch] pb-6 text-lg">{answer}</p>
        </details>
      ))}
    </section>
  );
}

export function Closing({ page }: { page: "home" | "independent" | "individual" | "masterclasses" }) {
  const individual = page === "individual";
  return (
    <section id="consultation" className="bg-banner">
      <div className="page-container grid items-center justify-between gap-y-7 pb-14 pt-9 lg:grid-cols-[49%_44%] lg:pb-20 lg:pt-14">
        <h2 className="text-[clamp(2.4rem,5.2vw,4.625rem)] leading-[1.1] tracking-[-.025em]">
          {individual ? "Begin with a free consultation." : "Ready to start in February?"}
        </h2>
        <div className="space-y-5 text-lg sm:text-xl">
          <p>{individual ? "We talk about your child, their subjects and what would suit them." : "Join by Sunday 17 January 2027 to start in February. Your child completes the Quick Diagnostic, then starts on Monday 1 February."}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-lg">
            {individual ? <BookingLink /> : <PrimaryLink href={page === "independent" ? "#prices" : "/independent-study"}>Join Independent Study</PrimaryLink>}
            <SectionLink href={individual ? "/independent-study" : "/consultation"} className="text-link font-semibold">
              {individual ? "See Independent Study" : "Ask about one-to-one"}
            </SectionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
