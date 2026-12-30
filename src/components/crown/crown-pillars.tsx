import Link from "next/link";
import { pillars } from "@/lib/programmes";

export function CrownPillars() {
  return (
    <section id="method" aria-labelledby="how-heading" className="bg-banner pb-16 pt-32 min-[941px]:pb-[88px] lg:pt-24">
      <div id="how-it-works" className="mx-auto max-w-[1160px] px-6 max-[375px]:px-[18px]">
        <h2 id="how-heading" className="text-[clamp(31px,3.8vw,46px)] leading-[1.25] tracking-normal">
          <span className="block">First we find the gaps.</span>{" "}
          <span className="block">Then we teach.</span>
        </h2>
        <ol className="mt-10 grid gap-7 min-[681px]:grid-cols-2 min-[941px]:grid-cols-4">
          {pillars.map(({ title, lines, href }, index) => (
            <li key={title} className="border-t-[3px] border-ink pt-[18px]">
              <h3 className="text-[26px] leading-[1.25]">
                <span aria-hidden="true">{index + 1}. </span>{title}
              </h3>
              <p className="mt-2.5 space-y-1.5 text-[19px] leading-[1.6] [text-wrap:wrap]">
                {href ? (
                  <Link href={href} className="inline-block min-h-11 hover:underline">{lines[0]}</Link>
                ) : lines.map(line => <span key={line} className="block">{line}</span>)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
