import { PrimaryLink } from "@/components/crown/booking-link";
import { Closing, FeatureList, Plans, ProgrammeHero, Questions, Reviews, Steps } from "@/components/crown/programmes";
import { WaveDivider } from "@/components/crown/wave-divider";
import { SectionLink } from "@/components/layout/section-link";
import { crown } from "@/lib/constants";
import { editorialImages } from "@/lib/editorial-images";
import { included, independentPlans, independentQuestions, joining, support, writing } from "@/lib/programmes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Independent Study Programme | Crown Science Education",
  description: "Your child works independently. We keep them on track. A clear monthly plan for Science, Maths or both.",
  path: "/independent-study",
});

export default function IndependentStudyPage() {
  return (
    <>
      <ProgrammeHero label="Independent Study Programme, Years 9 to 11"
        title="Your child works independently. We keep them on track." image={editorialImages.workbooks}>
        <p>A clear monthly plan for Science, Maths or both.</p>
        <p>Prepared by a current secondary school teacher and middle leader. Over 12 years’ experience in UK schools. Former Head of Department.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <PrimaryLink href="#prices">Join Independent Study</PrimaryLink>
          <SectionLink href="#offer" className="text-link font-semibold">One month free</SectionLink>
        </div>
      </ProgrammeHero>

      <div className="page-container grid items-start justify-between gap-y-10 pb-12 pt-28 lg:grid-cols-[42%_51%] lg:pb-20 lg:pt-36">
        <section>
          <h2 className="home-heading">How long it runs</h2>
          <dl className="my-6 divide-y divide-logo-teal border-y border-logo-teal">
            {[["Years 9 and 10", "7 months", "February to August 2027"], ["Year 11", "5 months", "February to June 2027"]].map(([years, duration, dates]) => (
              <div key={years} className="flex items-baseline justify-between gap-2 py-4">
                <dt className="text-lg font-semibold">{years}</dt>
                <dd className="text-right"><strong className="block text-xl">{duration}</strong>{dates}</dd>
              </div>
            ))}
          </dl>
          <p className="text-lg">For Years 9 and 10, the programme continues through the summer holidays, so your child keeps learning and is ready for September.</p>
        </section>
        <section id="offer" tabIndex={-1}>
          <h2 className="home-heading">One month free</h2>
          <p className="mt-5 text-lg font-semibold">Join by Sunday 17 January and pay in full.</p>
          <p className="text-lg">For families who start on Monday 1 February.</p>
          <table className="mt-6 w-full text-left sm:text-lg [&_th]:px-2 [&_th]:py-4 [&_th]:font-semibold">
            <thead className="bg-marigold">
              <tr><th scope="col">Pay in full</th><th scope="col">Both subjects</th><th scope="col">One subject</th></tr>
            </thead>
            <tbody className="font-display text-xl tabular-nums sm:text-2xl [&_th]:font-sans [&_th]:text-base [&_tr]:border-b [&_tr]:border-logo-teal">
              <tr><th scope="row">Years 9 and 10, to August</th><td>£360</td><td>£240</td></tr>
              <tr><th scope="row">Year 11, to June</th><td>£240</td><td>£160</td></tr>
            </tbody>
          </table>
        </section>
      </div>

      <section className="bg-mist">
        <div className="page-container home-section">
          <h2 id="prices" className="home-heading mb-8 scroll-mt-6" tabIndex={-1}>Choose Science, Maths or both</h2>
          <Plans plans={independentPlans} />
        </div>
      </section>
      <Reviews />
      <FeatureList title="We hold your child to account." items={support} />
      <Steps title="How to join" items={joining} />
      <FeatureList title="What your child receives" items={included} />
      <section id="samples" className="bg-banner">
        <div className="page-container home-section flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="home-heading">See how we teach.</h2>
            <p className="mt-4 text-xl">Watch sample lessons with your child on our YouTube channel.</p>
          </div>
          <PrimaryLink href={crown.youtubeUrl}>Watch on YouTube</PrimaryLink>
        </div>
      </section>
      <FeatureList title="Why your child writes it down." items={writing} />
      <div className="relative pb-16 md:pb-24">
        <Questions questions={independentQuestions} />
        <WaveDivider mirrored />
      </div>
      <Closing page="independent" />
    </>
  );
}
