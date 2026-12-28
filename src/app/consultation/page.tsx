import type { Metadata } from "next";
import Image from "next/image";
import { editorialImages } from "@/lib/editorial-images";
import { SectionLink } from "@/components/layout/section-link";
import { pageMetadata } from "@/lib/seo";
import { TogeverBookingWidget } from "@/components/forms/togever-booking-widget";
import { Arrow } from "@/components/crown/arrow";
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
    <div className="page-container">
      <section id="book" className="grid items-start gap-8 py-10 md:py-16 lg:grid-cols-[38%_57%] lg:justify-between lg:gap-0">
        <div>
          <p className="eyebrow">Consultation with Taiwo</p>
          <h1 className="my-6 md:text-[clamp(2.7rem,4vw,3.75rem)]">Book a free 25‑minute call</h1>
          <p className="lead">Choose a time to talk about your child’s progress, the subjects they’re taking and where they need help. There’s no obligation to enrol.</p>
          <p className="mt-6">One-to-one tuition starts with a hand-marked assessment at £{crown.assessmentFee} per subject.</p>
          <SectionLink href="#diagnostic" className="text-link">See assessment fees <Arrow className="rotate-90" /></SectionLink>
          <div className="mt-6 space-y-1 border-t border-line pt-5">
            <p className="font-medium">Prefer to get in touch directly?</p>
            <a href={crown.phoneHref} className="flex min-h-11 w-fit items-center hover:underline">{crown.phone}</a>
            <a href={`mailto:${crown.email}`} className="flex min-h-11 w-fit items-center hover:underline">{crown.email}</a>
          </div>
        </div>
        <TogeverBookingWidget />
      </section>
      <section id="diagnostic" className="chapter lg:grid-rows-[auto_1fr] lg:gap-y-6">
        <h2>Diagnostic assessments</h2>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <p className="mb-6 text-lg">We agree which papers your child will sit on the call. Payment is due after the consultation.</p>
          <dl className="divide-y divide-line border-y border-line">
            {assessments.map(([name, detail, price]) => (
              <div key={name} className="flex justify-between gap-4 py-5 text-xl font-medium">
                <dt>{name}<span className="block text-base font-normal text-ink-muted">{detail}</span></dt>
                <dd>£{price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-lg">Your child writes their answers by hand at home. A qualified teacher marks the papers by hand and returns them with full mark schemes and a written report on strengths and areas to work on.</p>
        </div>
        <Image src={editorialImages.marking.src} alt={editorialImages.marking.alt}
          sizes="(min-width: 1410px) 459px, (min-width: 1024px) 33vw, (min-width: 512px) 460px, 90vw"
          className="h-auto w-full max-w-[460px]" />
      </section>
      <section className="chapter">
        <h2>Discussing the results</h2>
        <div className="space-y-5 text-lg">
          <p>You and your child meet with Taiwo to go through the work. She’ll explain where your child lost marks, how that connects to their schoolwork and which Crown programme would suit them best.</p>
          <p>You’ll agree a timetable around school, a three-month plan and a review date.</p>
          <div className="flex flex-wrap gap-x-8">
            <SectionLink href="#book" className="text-link">Choose a time <Arrow className="-rotate-90" /></SectionLink>
            <SectionLink href="/#programmes" className="text-link">Tuition fees <Arrow /></SectionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
