import { PrimaryLink } from "@/components/crown/booking-link";
import { Closing, ProgrammeHero } from "@/components/crown/programmes";
import { WaveDivider } from "@/components/crown/wave-divider";
import { SectionLink } from "@/components/layout/section-link";
import { WorkbookDisplay } from "@/components/workbooks/workbook-display";
import { crown } from "@/lib/constants";
import { editorialImages } from "@/lib/editorial-images";
import { holidayFees } from "@/lib/programmes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Exam Masterclasses and Foundations | Crown Science Education",
  description: "Live exam preparation for Years 10 and 11, and a strong start for Years 7 and 8.",
  path: "/masterclasses",
});

export default function MasterclassesPage() {
  return (
    <>
      <ProgrammeHero label="GCSE Science and Maths" title="Exam Masterclasses and Foundations." image={editorialImages.teaching}>
        <p>Live exam preparation for Years 10 and 11, and a strong start for Years 7 and 8.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <PrimaryLink href="#masterclasses">See masterclasses</PrimaryLink>
          <SectionLink href="#foundations" className="text-link font-semibold">See Foundations</SectionLink>
        </div>
      </ProgrammeHero>

      <div className="pb-14 pt-28 lg:pb-20 lg:pt-36">
        <section id="masterclasses" className="page-container grid items-start justify-between gap-y-6 lg:grid-cols-[42%_52%]">
          <div className="space-y-4 text-lg lg:text-xl">
            <p className="font-semibold">Years 10 and 11</p>
            <h2 className="home-heading">Exam Masterclasses</h2>
            <p className="font-display text-3xl">From £100</p>
            <p>For pupils aiming for grades 7 to 9 who want live exam preparation.</p>
            <p>Four 1-hour masterclasses each holiday: Biology, Chemistry, Physics and Maths.</p>
            <p>AQA Combined or Triple Science, and Pearson Edexcel Maths. Higher tier.</p>
          </div>
          <div>
            <dl className="divide-y divide-logo-teal border-y border-logo-teal">
              {holidayFees.map(([label, price]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-lg font-semibold">{label}</dt>
                  <dd className="font-display text-2xl tabular-nums">{price}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-6 bg-marigold px-4 py-4 text-lg"><strong>Year 11, February to June: £425.</strong> All 3 holidays and the 9 night‑before sessions.</p>
            <PrimaryLink href="/consultation">Ask about masterclasses</PrimaryLink>
          </div>
        </section>
      </div>

      <section id="foundations" className="bg-mist">
        <div className="page-container home-section grid items-start justify-between gap-y-6 text-lg lg:grid-cols-[42%_52%] lg:text-xl">
          <div className="space-y-4">
            <p className="font-semibold">Years 7 and 8</p>
            <h2 className="home-heading">Foundations</h2>
            <p className="font-display text-2xl">Email us first</p>
            <p>We will advise you on what suits your child.</p>
            <PrimaryLink href={`mailto:${crown.email}?subject=Years%207%20and%208`}>Email us</PrimaryLink>
          </div>
          <div className="space-y-5">
            <p>Year 7: the GCSEs are changing. We will build our programme once the final details are out. Email us to join the waiting list.</p>
            <p className="font-semibold">Year 8: bridging videos, £40 a month.</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Recorded videos, Year 8 into Year 9</li>
              <li>A progress check-in every half term</li>
              <li>A report every term</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="booklets" className="relative pb-16 md:pb-24">
        <div className="page-container home-section grid items-center justify-between gap-y-7 md:grid-cols-[45%_49%]">
          <div className="space-y-5 text-lg lg:text-xl">
            <h2 className="home-heading">Booklets and lessons.</h2>
            <p>Order a single lesson for £1.99 or a full unit booklet for £5.99. We email you the PDF.</p>
            <p>Printed booklets are available on request.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <PrimaryLink href="/workbooks">Browse courses and topics</PrimaryLink>
              <SectionLink className="text-link" href="/workbooks#order">Order by email</SectionLink>
            </div>
          </div>
          <WorkbookDisplay />
        </div>
        <WaveDivider mirrored />
      </section>
      <Closing page="masterclasses" />
    </>
  );
}
