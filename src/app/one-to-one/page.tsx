import Image from "next/image";
import { BookingLink } from "@/components/crown/booking-link";
import { Closing, FeatureList, Plans, ProgrammeHero, Questions, Reviews, Steps } from "@/components/crown/programmes";
import { WaveDivider } from "@/components/crown/wave-divider";
import { SectionLink } from "@/components/layout/section-link";
import { editorialImages } from "@/lib/editorial-images";
import { independence, individualIncludes, individualPlans, individualQuestions, individualReviews } from "@/lib/programmes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Progress Accelerator | Crown Science Education",
  description: "One teacher who knows your child. Live one-to-one lessons in Biology, Chemistry, Physics and Maths.",
  path: "/one-to-one",
});

export default function OneToOnePage() {
  return (
    <>
      <ProgrammeHero label="Progress Accelerator: one-to-one, Years 9 to 11"
        title="One teacher who knows your child." image={editorialImages.workspace}>
        <p>Live one-to-one lessons in Biology, Chemistry, Physics and Maths.</p>
        <p>Taught by a current secondary school teacher and middle leader. Over 12 years’ experience in UK schools. Former Head of Department.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <BookingLink />
          <SectionLink href="#prices" className="text-link font-semibold">Tuition fees</SectionLink>
        </div>
      </ProgrammeHero>
      <section className="page-container pb-12 pt-28 lg:pb-20 lg:pt-36">
        <h2 id="prices" tabIndex={-1} className="home-heading mb-8 scroll-mt-6">Tuition fees</h2>
        <Plans plans={individualPlans} />
      </section>
      <div className="bg-mist">
        <FeatureList title="Every plan includes" items={individualIncludes}>
          <p>Science: AQA and Pearson Edexcel. Maths: Pearson Edexcel and OCR. IGCSE Maths and Science.</p>
          <h3 className="pt-4">Before lessons begin</h3>
          <p>Your child completes our Full Diagnostic assessment, with a detailed written report and a results meeting. £150 for Science, £150 for Maths.</p>
          <SectionLink href="/consultation#diagnostic" className="text-link">Assessment fees</SectionLink>
        </FeatureList>
      </div>
      <Reviews reviews={individualReviews} />
      <Steps title="From one-to-one to independence." items={independence}
        intro="We do not want your child to need us for ever. We want them ready to work on their own." />
      <section className="page-container home-section grid items-center justify-between gap-y-6 md:grid-cols-[45%_49%]">
        <div>
          <h2 className="home-heading">Marking that shows what to do next.</h2>
          <p className="mt-5 text-xl">A tick tells a child they were right. Good feedback shows them how to gain the mark they missed.</p>
        </div>
        <Image src={editorialImages.marking.src} alt={editorialImages.marking.alt} sizes="(min-width: 1360px) 584px, (min-width: 768px) 44vw, 90vw" />
      </section>
      <div className="relative pb-16 md:pb-24">
        <Questions questions={individualQuestions} />
        <WaveDivider mirrored />
      </div>
      <Closing page="individual" />
    </>
  );
}
