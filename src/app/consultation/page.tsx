'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const diagnosticPackages = [
  {
    name: 'Science Diagnostic',
    price: '£150',
    covers: 'Biology, Chemistry and Physics',
  },
  {
    name: 'Science + Maths Diagnostic',
    price: '£250',
    saving: 'save £50',
    covers: 'All three sciences and Maths',
    label: 'Most complete picture',
    highlighted: true,
  },
  {
    name: 'Maths Diagnostic',
    price: '£150',
    covers: 'Two Maths papers',
  },
];

const includedInEveryPackage = [
  'A diagnostic assessment completed at home and handwritten, just like a real exam, then marked by hand by a qualified teacher, not by a computer',
  'Marked work returned with the full mark schemes, so your child can see exactly where marks were gained and lost',
  'A detailed written report showing your child\u2019s strengths and the specific skills they need to develop',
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

const WIDGET_URL = process.env.NEXT_PUBLIC_TOGEVER_WIDGET_URL || 'http://localhost:3000';

export default function ConsultationPage() {
  useEffect(() => {
    // Auto-resize iframe based on content
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'togever-booking-resize') {
        const iframe = document.getElementById('togever-booking-iframe') as HTMLIFrameElement;
        if (iframe) {
          iframe.style.height = e.data.height + 'px';
        }
      }
    };

    // Update iframe src with parent domain
    const iframe = document.getElementById('togever-booking-iframe') as HTMLIFrameElement;
    if (iframe && typeof window !== 'undefined') {
      const parentDomain = window.location.hostname;
      const url = new URL(iframe.src);
      url.searchParams.set('parentDomain', parentDomain);
      iframe.src = url.toString();
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero section */}
      <section className="border-b border-foreground/10 bg-gradient-to-b from-crown-gold-50/50 to-background">
        <div className="mx-auto max-w-2xl px-6 py-16 text-center sm:py-20">
          <Reveal>
            <p className="text-sm font-medium tracking-wide text-crown-gold-600">
              Free 25-minute consultation call, followed by a paid diagnostic assessment
            </p>
          </Reveal>
          <Reveal>
            <h1 className="mt-4 font-serif text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              Book Your Discovery Call
            </h1>
          </Reveal>
          <Reveal>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Start with a free 25-minute call about your child&apos;s progress and goals. We then arrange a diagnostic assessment in Science, Maths or both, and recommend the right programme based on the results.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Widget section */}
      <section id="book" className="scroll-mt-28 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <iframe
              id="togever-booking-iframe"
              src={`${WIDGET_URL}/book?embed=true`}
              width="100%"
              frameBorder="0"
              scrolling="no"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{
                border: 'none',
                minHeight: '600px',
                overflow: 'hidden',
              }}
            />
          </Reveal>
        </div>
      </section>
      {/* Diagnostic packages */}
      <section
        id="diagnostic"
        className="border-t border-border py-16 sm:py-20"
        aria-labelledby="diagnostic-title"
      >
        <div className="page-container">
          <Reveal>
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <p className="eyebrow">Diagnostic assessment</p>
              <h2 id="diagnostic-title">Choose a diagnostic package.</h2>
              <p className="lead">
                Payment for the diagnostic is taken after the consultation call,
                once the right package is agreed.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {diagnosticPackages.map((pkg) => (
              <Reveal key={pkg.name}>
                <div
                  className={cn(
                    'h-full space-y-5 rounded-md p-6',
                    pkg.highlighted
                      ? 'border border-primary/20 bg-gradient-to-b from-primary/[0.04] to-card ring-1 ring-primary/10'
                      : 'border border-border bg-card'
                  )}
                >
                  <div>
                    {pkg.label ? (
                      <span className="inline-block rounded-sm bg-primary/10 px-3 py-1.5 text-xs font-medium tracking-wide text-primary-800">
                        {pkg.label}
                      </span>
                    ) : (
                      <span className="inline-block px-3 py-1.5 text-xs" aria-hidden="true">
                        &nbsp;
                      </span>
                    )}
                    <h3 className="mt-4">{pkg.name}</h3>
                  </div>
                  <p className="font-display text-4xl tracking-tight tabular-nums">
                    {pkg.price}
                    {pkg.saving && (
                      <span className="ml-2 font-sans text-sm text-muted-foreground">
                        ({pkg.saving})
                      </span>
                    )}
                  </p>
                  <div className="h-px w-full bg-border" aria-hidden="true" />
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Covers:</span>{' '}
                    {pkg.covers}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 rounded-md border border-border bg-card p-6 sm:p-8">
              <h3 className="text-lg">Included in every package</h3>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {includedInEveryPackage.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-crown-gold-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
                <li className="flex gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-crown-gold-500" aria-hidden="true" />
                  <div>
                    <span>
                      A results consultation with Taiwo, with your child involved, covering:
                    </span>
                    <ul className="mt-3 list-disc space-y-2 pl-5">
                      {resultsConsultationCovers.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

          <div className="mt-8 flex justify-center">
            <Button size="lg" asChild>
              <Link href="/consultation#book">Book a consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
