import type { Metadata } from "next";
import Image from "next/image";
import { editorialImages } from "@/lib/editorial-images";
import { SectionLink } from "@/components/layout/section-link";
import { pageMetadata } from "@/lib/seo";
import { TogeverBookingWidget } from "@/components/forms/togever-booking-widget";
import { SolidCrown, CrownDots } from "@/components/crown/crown-mark";
import { WaveDivider } from "@/components/crown/wave-divider";
import { crown } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Book a consultation | Crown Science Education",
  description:
    "Start with a free 25-minute call about your child’s progress and goals, followed by a diagnostic assessment in Science, Maths or both.",
  path: "/consultation",
});

const assessments = [
  ["Science", "Biology, Chemistry and Physics count as one subject", crown.assessmentFee],
  ["Maths", "Two Maths papers", crown.assessmentFee],
  ["Science and Maths", "All three sciences and Maths", 2 * crown.assessmentFee],
];

export default function ConsultationPage() {
  return (
    <div className="bg-white">
      <section aria-labelledby="consultation-title" className="relative bg-banner text-white">
        <div className="page-container relative z-10 grid items-start justify-between gap-y-7 pb-[76px] pt-7 max-lg:max-w-[650px] lg:grid-cols-[42%_52%] lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:pt-16">
          <div>
            <p className="flex items-center gap-3 font-semibold sm:text-xl">
              <SolidCrown className="w-8 text-marigold sm:w-[38px]" /> Consultation with Taiwo
            </p>
            <h1 id="consultation-title" className="mb-5 mt-4 text-[clamp(2.125rem,10.25vw,4rem)] leading-[1.12] tracking-[-.025em] lg:text-[clamp(2.75rem,4.55vw,4.125rem)]">
              Book a free 25‑minute call
            </h1>
            <p className="text-lg leading-normal sm:text-xl">
              We’ll talk about your child’s progress, the subjects they’re taking and where they need help. There’s no obligation to enrol.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 font-semibold sm:text-lg">
              <SectionLink href="#book" className="text-link font-semibold focus-visible:outline-white">Choose a time</SectionLink>
              <SectionLink href="#diagnostic" className="text-link font-semibold focus-visible:outline-white">Assessment fees</SectionLink>
            </div>
          </div>

          <div id="book" tabIndex={-1} className="min-w-0 bg-white text-ink shadow-[10px_12px_0_rgba(30,30,31,0.18)] focus-visible:outline-marigold lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mb-32">
            <TogeverBookingWidget />
          </div>

          <div className="border-t border-white/40 pb-5 pt-6 lg:pb-10">
            <SectionLink href="/#about-taiwo" className="group flex w-fit items-center gap-4 focus-visible:outline-white">
              <Image src={editorialImages.portrait} alt="" width={76} priority
                className="size-16 rounded-full object-cover object-[50%_30%] lg:size-[76px]" />
              <span>
                <strong className="text-lg group-hover:underline lg:text-xl">Taiwo Adeyemi</strong>
                <span className="block leading-snug lg:text-lg">Founder and Director of Learning</span>
              </span>
            </SectionLink>
            <p className="mb-1 mt-6 text-lg">Prefer to get in touch directly?</p>
            <div className="flex flex-wrap gap-x-6 sm:text-lg [&_a]:focus-visible:outline-white">
              <a href={crown.phoneHref} className="text-link">{crown.phone}</a>
              <a href={`mailto:${crown.email}`} className="text-link">{crown.email}</a>
            </div>
          </div>
        </div>
        <WaveDivider white />
      </section>

      <div className="relative pb-28 pt-10 lg:pb-40 lg:pt-32">
        <section id="diagnostic" aria-labelledby="assessment-title" className="page-container grid items-start justify-between gap-y-7 max-lg:max-w-[650px] lg:grid-cols-[42%_52%] lg:grid-rows-[auto_1fr]">
          <div>
            <h2 id="assessment-title" className="home-heading">Diagnostic assessments</h2>
            <p className="mt-5 text-lg leading-normal sm:text-xl">
              One-to-one tuition starts with a hand-marked assessment at £{crown.assessmentFee} per subject. We’ll agree which papers your child will sit on the call. Payment is due after the consultation.
            </p>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <dl className="divide-y divide-logo-teal border-y border-logo-teal">
              {assessments.map(([name, detail, price]) => (
                <div key={name} className="flex items-baseline justify-between gap-4 py-5 lg:py-6">
                  <dt className="text-xl font-semibold sm:text-2xl">{name}
                    <span className="mt-1 block text-base font-normal sm:text-lg">{detail}</span>
                  </dt>
                  <dd className="font-display text-2xl tabular-nums sm:text-3xl">£{price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 text-lg sm:text-xl">
              Your child writes their answers by hand at home. A qualified teacher marks the papers by hand and returns them with full mark schemes and a written report on strengths and areas to work on.
            </p>
          </div>
          <Image src={editorialImages.marking.src} alt={editorialImages.marking.alt}
            sizes="(min-width: 1355px) 501px, (min-width: 1024px) 37vw, (min-width: 723px) 650px, 90vw"
            className="h-auto w-full" />
        </section>
        <WaveDivider mirrored />
      </div>

      <section className="bg-banner text-white" aria-labelledby="results-title">
        <div className="page-container grid items-start justify-between gap-y-5 pb-14 pt-6 max-lg:max-w-[650px] lg:grid-cols-[42%_52%] lg:pb-24 lg:pt-10">
          <h2 className="home-heading" id="results-title">Discussing the results</h2>
          <div className="space-y-5 text-lg sm:text-xl">
            <p>You and your child meet with Taiwo to go through the work. She’ll explain where your child lost marks, how that connects to their schoolwork and which Crown programme would suit them best.</p>
            <p>You’ll agree a timetable around school, a three-month plan and a review date.</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-2 text-lg">
              <SectionLink href="#book" className="group inline-flex min-h-14 items-center gap-3 rounded-lg bg-marigold px-6 font-semibold text-ink transition-colors hover:bg-butter focus-visible:outline-white">
                Choose a time <CrownDots />
              </SectionLink>
              <SectionLink href="/#programmes" className="text-link font-semibold focus-visible:outline-white">Tuition fees</SectionLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
