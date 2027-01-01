import { JoinForm, type Quotes } from "@/components/independent-study/join-form";
import { getQuote, isPlan, plans, yearGroups, type PlanKey } from "@/lib/independent-study/schedule";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join Independent Study | Crown Science Education",
  description: "Choose Science, Maths or both, and join the Independent Study Programme for Years 9 to 11.",
  path: "/independent-study/join",
});

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ plan?: string | string[] }> }) {
  const { plan } = await searchParams;
  const now = new Date();
  const quotes = Object.fromEntries((Object.keys(plans) as PlanKey[]).map((key) => [
    key,
    Object.fromEntries(yearGroups.map((year) => [
      year, { quarterly: getQuote(key, year, "quarterly", now), full: getQuote(key, year, "full", now) },
    ])),
  ])) as Quotes;

  return (
    <section className="page-container max-w-[860px] pb-20 pt-10 lg:pt-16">
      <h1 className="text-[clamp(2rem,6vw,3.5rem)] leading-[1.12] tracking-[-.025em]">Join Independent Study.</h1>
      <p className="mb-10 mt-4 text-lg sm:text-xl">Tell us about your child, choose how to pay, then pay securely with Stripe.</p>
      <JoinForm quotes={quotes} initialPlan={isPlan(plan) ? plan : "both"} />
    </section>
  );
}
