import type { Metadata } from 'next';
import { pageMetadata } from "@/lib/seo";
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Stagger } from '@/components/motion/stagger';
import { Button } from '@/components/ui/button';
import { CrownDots, CrownMark } from '@/components/crown/crown-mark';
import { TogeverBookingWidget } from '@/components/forms/togever-booking-widget';
import { crown } from '@/lib/constants';
import { cn } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: "Book a consultation | Crown Science Education",
  description:
    "Start with a free 25-minute call about your child’s progress and goals, followed by a diagnostic assessment in Science, Maths or both.",
  path: "/consultation",
});

const diagnosticPackages = [
  {
    name: 'Science Diagnostic',
    price: '£150',
    covers: 'Covers Biology, Chemistry and Physics.',
  },
  {
    name: 'Science + Maths Diagnostic',
    price: '£250',
    saving: 'save £50',
    covers: 'Covers all three sciences and Maths.',
    label: 'Most complete picture',
    highlighted: true,
  },
  {
    name: 'Maths Diagnostic',
    price: '£150',
    covers: 'Covers two Maths papers.',
  },
];

const includedInEveryPackage = [
  'A diagnostic assessment completed at home and handwritten, just like a real exam, then marked by hand by a qualified teacher, not by a computer',
  'Marked work returned with the full mark schemes, so your child can see exactly where marks were gained and lost',
  'A detailed written report showing your child’s strengths and the specific skills they need to develop',
];

const resultsConsultationCovers = [
  'an honest picture of where your child is now',
  'an honest recommendation on whether one-to-one tuition, small-group tuition or independent support suits them best',
  'how their Crown programme will be shaped around the diagnostic results',
  'how what they learn at Crown connects to what they are learning at school',
  'a personalised timetable built around their school and courses',
  'an initial three-month programme plan',
  'a set date to review their progress',
];

export default function ConsultationPage() {
  return (
    <div className="bg-cream">
      {/* Intro */}
      <section className="page-container pb-12 pt-12 md:pb-16 md:pt-16" aria-labelledby="consultation-title">
        <Stagger className="max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-mist px-4 py-1.5 text-[13px] font-semibold uppercase leading-[18px] tracking-wider text-petrol">
            <CrownMark className="h-3.5 w-4 text-[#D99B38]" strokeWidth={4} dotRadius={3.5} />
            Book a consultation
          </span>
          <h1 id="consultation-title" className="text-ink">
            Start with a free 25-minute call.
          </h1>
          <p className="lead max-w-2xl">
            Talk to us about your child&rsquo;s progress and goals. We then
            arrange a diagnostic assessment in Science, Maths or both, and
            recommend the right programme based on the results.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button size="lg" className="group gap-2.5" asChild>
              <Link href="#book">
                <span>Book your free call</span>
                <CrownDots />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#diagnostic">See diagnostic packages</Link>
            </Button>
          </div>
        </Stagger>
      </section>

      {/* Diagnostic packages */}
      <section id="diagnostic" className="page-container scroll-mt-28 pb-16 md:pb-20" aria-labelledby="diagnostic-title">
        <Reveal>
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="eyebrow">Step two · after your call</p>
            <h2 id="diagnostic-title" className="text-ink">
              Diagnostic assessments
            </h2>
            <p className="text-[17px] leading-[27px] text-ink-muted">
              Payment for the diagnostic is taken after the consultation call,
              once the right package is agreed.
            </p>
          </div>

          <div className="mb-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {diagnosticPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={cn(
                  'relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-3xl p-8',
                  pkg.highlighted ? 'bg-ink-soft text-[#F4EFF2]' : 'border border-line bg-white'
                )}
              >
                {pkg.highlighted && (
                  <CrownMark
                    className="pointer-events-none absolute -bottom-6 -right-6 -z-10 h-32 w-40 -rotate-12 select-none text-[#EEB45B]/10"
                    strokeWidth={2.5}
                    dotRadius={3}
                  />
                )}
                <div className="space-y-4">
                  {pkg.label && (
                    <span className="inline-block rounded-full bg-marigold px-3.5 py-1 text-[13px] font-semibold text-[#291800]">
                      {pkg.label}
                    </span>
                  )}
                  <h3 className={cn('text-[26px] leading-[34px]', pkg.highlighted ? 'text-[#F4EFF2]' : 'text-ink')}>
                    {pkg.name}
                  </h3>
                  <p className="flex flex-wrap items-baseline gap-3">
                    <span
                      className={cn(
                        'font-display text-[42px] font-bold leading-[50px] tabular-nums',
                        pkg.highlighted ? 'text-[#F4EFF2]' : 'text-ink'
                      )}
                    >
                      {pkg.price}
                    </span>
                    {pkg.saving && (
                      <span className="text-[15px] font-semibold text-marigold">{pkg.saving}</span>
                    )}
                  </p>
                  <p className={cn('text-[17px] leading-[27px]', pkg.highlighted ? 'text-ink-faint' : 'text-ink-muted')}>
                    {pkg.covers}
                  </p>
                </div>
                <Link
                  href="#book"
                  className={cn(
                    'inline-flex h-11 items-center justify-center rounded-full px-5 text-[15px] font-semibold transition-colors',
                    pkg.highlighted
                      ? 'bg-marigold text-ink hover:bg-marigold-dim'
                      : 'border border-line text-ink hover:border-ink'
                  )}
                >
                  Discuss on your call
                </Link>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-3xl bg-mist p-7 md:p-12 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-4">
              <h3 className="font-sans text-[19px] font-semibold leading-[26px] text-ink">
                Included in every package
              </h3>
              <ul className="space-y-3.5 text-[17px] leading-[27px] text-ink-muted">
                {includedInEveryPackage.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-petrol" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-sans text-[19px] font-semibold leading-[26px] text-ink">
                A results consultation with Taiwo, with your child involved, covering:
              </h3>
              <ul className="space-y-2.5 text-[17px] leading-[27px] text-ink-muted">
                {resultsConsultationCovers.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-petrol" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Booking widget */}
      <section id="book" className="page-container scroll-mt-28 pb-20 md:pb-24" aria-labelledby="book-title">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EEB45B]" />
                  <span className="h-2 w-2 -translate-y-0.5 rounded-full bg-[#EEB45B]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EEB45B]" />
                </span>
                <p className="eyebrow">Free 25-minute call</p>
              </div>
              <h2 id="book-title" className="text-ink">
                Book your free call
              </h2>
              <p className="text-[17px] leading-[27px] text-ink-muted">
                Choose a time that suits you and tell us a little about your
                child. There is no obligation following the consultation.
              </p>
            </div>
            <div className="space-y-4 rounded-2xl border border-line bg-white p-6">
              <div className="space-y-1.5 text-[15px] leading-6 text-ink-muted">
                <p>
                  Prefer to talk now?{' '}
                  <a href={crown.phoneHref} className="font-semibold text-petrol underline-offset-4 hover:underline">
                    {crown.phone}
                  </a>
                </p>
                <p>
                  Or email{' '}
                  <a href={`mailto:${crown.email}`} className="font-semibold text-petrol underline-offset-4 hover:underline">
                    {crown.email}
                  </a>
                </p>
              </div>
              <div className="border-t border-line/60 pt-3">
                <p className="text-[13px] font-semibold leading-[18px] text-petrol">
                  Next places open February half term 2027.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 md:p-6">
              <TogeverBookingWidget />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
