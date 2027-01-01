import type { Metadata } from "next";
import Image from "next/image";
import { Play } from "lucide-react";
import { SectionLink } from "@/components/layout/section-link";
import { PrimaryLink } from "@/components/crown/booking-link";
import { CrownMark } from "@/components/crown/crown-mark";
import { CrownPillars } from "@/components/crown/crown-pillars";
import { DiagnosticExample } from "@/components/crown/diagnostic-example";
import { TaiwoIntroduction } from "@/components/crown/taiwo-introduction";
import { StageExplorer } from "@/components/crown/stage-explorer";
import { WaveDivider } from "@/components/crown/wave-divider";
import { WorkbookDisplay } from "@/components/workbooks/workbook-display";
import { editorialImages } from "@/lib/editorial-images";
import { credentials, pen } from "@/lib/programmes";
import { Closing, Programmes, Reviews } from "@/components/crown/programmes";
import { WorkbookOrderForm } from "@/components/workbooks/workbook-order-form";
import { jsonLdScript, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Crown Science Education | GCSE Science and Maths",
  description:
    "GCSE Science and Maths. Building independent learners. Structured teaching from a current secondary school teacher, planned around your child.",
  path: "/",
});

const introductionDuration = "2:24";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd)} />
      <section aria-labelledby="intro-title" className="relative bg-marigold">
        <div className="page-intro page-container grid gap-y-5 pb-16 pt-7 max-md:max-w-[580px] md:grid-cols-[47%_49%] md:justify-between md:gap-y-5 md:pb-[88px] lg:gap-y-7 md:pt-12 lg:pt-14">
          <div>
            <h1 id="intro-title" className="-ml-[.04em] mb-5 text-[clamp(2.25rem,11.7vw,4rem)] leading-[1.1] tracking-[-.03em] md:text-[clamp(2.5rem,5.65vw,4.875rem)]">
              <span className="block">GCSE Science and Maths.</span>{" "}
              <span className="mt-3 block text-[clamp(1.5rem,7.6vw,3rem)] md:text-[clamp(1.625rem,3.7vw,3.125rem)]">Building independent learners.</span>
            </h1>
            <p className="max-w-[520px] text-[19px] leading-[1.45] lg:text-[clamp(1.25rem,1.6vw,1.375rem)]">
              Structured teaching from a current secondary school teacher, planned around your child.
            </p>
            <p className="mt-5 border-t border-ink/40 pt-4 text-lg leading-normal lg:text-xl">
              Independent Study Programme: starts Monday 1 February.{" "}
              <strong className="block">£180 for 3 months of Science and Maths.</strong>
            </p>
          </div>
          <div>
            <div className="grid w-fit max-w-full gap-3 min-[1150px]:flex min-[1150px]:flex-wrap">
              <PrimaryLink href="/independent-study">Join Independent Study</PrimaryLink>
              <SectionLink href="#meet-taiwo"
                className="pressable inline-flex min-h-14 items-center justify-center gap-2.5 rounded-lg border-2 border-ink px-4 text-lg font-semibold hover:bg-ink hover:text-white lg:min-h-[62px]">
                <Play size={17} fill="currentColor" aria-hidden="true" />
                Watch Taiwo <span className="text-base font-normal tabular-nums">· {introductionDuration}</span>
              </SectionLink>
            </div>
            <SectionLink className="text-link mt-1 text-lg font-semibold" href="/one-to-one">See one-to-one</SectionLink>
          </div>
          <div className="relative z-10 mx-auto -mb-[148px] flex w-full min-w-0 max-w-[580px] flex-col gap-8 self-end md:col-start-2 md:row-span-2 md:row-start-1 md:-mb-[164px] md:max-w-none lg:-mb-[180px] lg:gap-10">
            <SectionLink href="#about-taiwo" className="group flex w-fit items-center gap-4">
              <Image src={editorialImages.portrait} alt="" width={76} priority
                className="size-16 rounded-full object-cover object-[50%_30%] lg:size-[76px]" />
              <span>
                <strong className="text-lg font-bold group-hover:underline lg:text-xl">Taiwo Adeyemi</strong>
                <span className="block text-base leading-snug lg:text-lg">
                  Director of Learning
                </span>
              </span>
            </SectionLink>
            <DiagnosticExample />
          </div>
        </div>
        <WaveDivider />
      </section>

      <CrownPillars />
      <TaiwoIntroduction duration={introductionDuration} />

      <section id="pen" className="page-container home-section grid items-center justify-between gap-y-7 lg:grid-cols-[48%_46%]">
        <div className="space-y-4 text-lg lg:text-xl">
          <h2 className="home-heading">Pen in their hand.</h2>
          <p className="font-display text-2xl leading-snug">{pen[0]}</p>
          {pen.slice(1, 4).map(text => <p key={text}>{text}</p>)}
        </div>
        <div className="space-y-5 text-lg lg:text-xl">
          <Image data-reveal="" src={editorialImages.teaching.src} alt={editorialImages.teaching.alt}
            sizes="(min-width: 1360px) 550px, (min-width: 1024px) 41vw, 90vw" className="h-auto w-full" />
          <p>{pen[4]}</p>
          <p className="font-semibold">{pen[5]}</p>
        </div>
      </section>

      <Programmes />

      <section id="courses" className="page-container home-section grid items-center justify-between gap-y-8 md:grid-cols-[47%_47%]">
        <div>
          <h2 className="home-heading mb-6">Programmes by year</h2>
          <StageExplorer />
        </div>
        <Image data-reveal="" src={editorialImages.workspace.src} alt={editorialImages.workspace.alt}
          sizes="(min-width: 1360px) 560px, (min-width: 768px) 42vw, 90vw"
          className="aspect-[8/5] h-auto w-full object-cover" />
      </section>

      <section id="about-taiwo" className="bg-mist">
        <div className="page-container grid items-center justify-between gap-y-8 py-12 md:grid-cols-[42%_51%] lg:py-16">
          <Image data-reveal="" src={editorialImages.about.src} alt={editorialImages.about.alt}
            sizes="(min-width: 1360px) 502px, (min-width: 768px) 37vw, (min-width: 445px) 400px, 90vw"
            className="aspect-[5/6] h-auto w-full max-w-[400px] justify-self-center object-cover md:max-w-none" />
          <div className="space-y-5 text-lg lg:text-xl">
            <div>
              <p className="eyebrow mb-3"><CrownMark className="w-12" />Director of Learning</p>
              <h2 className="text-[clamp(2.25rem,3.9vw,3.5rem)] tracking-[-.02em]">Taiwo Adeyemi</h2>
            </div>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-black">
              {credentials.map(item => <li key={item}>{item}</li>)}
            </ul>
            <p>Crown began at home, with the systems Taiwo built for her own sons. Every programme still starts with one question:</p>
            <blockquote className="text-balance font-display text-[clamp(1.3125rem,1.9vw,1.6875rem)] leading-normal">
              “If this were my own child, what would I build?”
            </blockquote>
            <SectionLink href="#meet-taiwo" className="text-link text-left font-semibold">
              <Play size={16} fill="currentColor" aria-hidden="true" />
              Watch Taiwo’s introduction
            </SectionLink>
          </div>
        </div>
      </section>

      <Reviews home />

      <section id="booklets" aria-labelledby="booklets-title" className="relative bg-mist">
        <div className="page-container grid items-start justify-between gap-y-9 pb-24 pt-12 lg:grid-cols-[45%_49%] lg:pb-36 lg:pt-20">
          <div className="space-y-5 text-lg lg:text-xl">
            <h2 id="booklets-title" className="home-heading">Booklets and lessons.</h2>
            <SectionLink href="/workbooks" aria-label="View Crown workbooks" className="block"><WorkbookDisplay /></SectionLink>
            <p>Order a single lesson for £1.99 or a full unit booklet for £5.99. We email you the PDF.</p>
            <p>Printed booklets are available on request.</p>
            <SectionLink href="/workbooks#catalogue" className="pressable inline-flex min-h-12 items-center rounded-lg border-2 border-ink px-4 text-base font-semibold hover:bg-ink hover:text-white lg:text-lg">Browse courses and topics</SectionLink>
          </div>
          <WorkbookOrderForm />
        </div>
        <WaveDivider mirrored />
      </section>

      <Closing page="home" />
    </>
  );
}
