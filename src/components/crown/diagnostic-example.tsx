"use client";

import { useState } from "react";
import { Caveat, Kalam } from "next/font/google";
import styles from "./diagnostic-example.module.css";

// Only the ink on the worksheets uses handwriting.
const pupil = Kalam({ subsets: ["latin"], weight: "400" });
const teacher = Caveat({ subsets: ["latin"], weight: "700" });
const prompt = "What undoes multiplying by 2?";
const answer = "a = 12 ÷ 2 = 6 m/s²";

export function DiagnosticExample() {
  const [corrected, setCorrected] = useState(false);
  const explanation = corrected
    ? "Dividing both sides by 2 gives an acceleration of 6 metres per second squared. Check by multiplying 2 by 6 to get 12."
    : "The pupil correctly writes F = ma and 12 = 2 times a, but then multiplies 12 by 2. The teacher circles the multiplication sign and asks what undoes multiplying by 2.";

  return (
    <figure className="relative z-10 mx-auto w-full min-w-0 max-w-[480px] md:col-start-2 md:row-span-3 md:row-start-1 md:max-w-none md:self-center lg:-mb-[152px] lg:self-end">
      <svg viewBox="0 0 600 640" role="img" className={styles.paper}
        aria-label={`Sample GCSE physics question. A 2 kg trolley has a resultant force of 12 N. Find its acceleration. ${explanation}`}>
        <g transform="rotate(2.5 300 320)">
          <rect x="26" y="26" width="548" height="590" className="fill-ink/15" />
          <rect x="18" y="14" width="548" height="590" fill="white" />
          <g className="fill-ink" fontSize="21">
            <text x="50" y="58" fontWeight="700" fontSize="17">CROWN SCIENCE EDUCATION</text>
            <text x="536" y="58" textAnchor="end" fontWeight="600" fontSize="17">GCSE Physics</text>
            <text x="50" y="112" fontWeight="700">04</text>
            <text x="90" y="112">A trolley of mass 2 kg has a resultant force</text>
            <text x="90" y="140">of 12 N acting on it. Find its acceleration.</text>
            <g className="stroke-ink" strokeWidth="2.5" fill="none">
              <path d="M50 72H536M120 258H440M310 205H400M388 197L402 205L388 213" />
              <rect x="178" y="176" width="132" height="58" className="fill-mist" />
              <circle cx="206" cy="246" r="11" />
              <circle cx="282" cy="246" r="11" />
            </g>
            <text x="244" y="212" textAnchor="middle" fontWeight="600">2 kg</text>
            <text x="356" y="192" textAnchor="middle" fontWeight="600">12 N</text>
          </g>
          <path d="M50 338H536M50 410H536M50 482H536M50 554H536" className="stroke-logo-teal/75" strokeWidth="1.5" />
          <g className={pupil.className} fontSize="42" fill="#22396B">
            <text x="96" y="330">F = m a</text>
            <text x="96" y="402">12 = 2 × a</text>
            <text x="96" y="474">{corrected ? answer : "a = 12 × 2 = 24 m/s²"}</text>
          </g>
          <g className={styles.pen}>
            <path pathLength="1" d="M268 314L282 330L316 286" />
            <path pathLength="1" style={{ animationDelay: ".3s" }} d="M322 386L336 402L370 358" />
            {corrected ? (
              <path pathLength="1" d="M484 458L498 474L532 430" />
            ) : (
              <g>
                <path pathLength="1" style={{ animationDelay: ".6s" }} transform="translate(9 16)"
                  d="M232 420C204 420 196 446 206 462C218 480 254 474 258 450C261 430 246 416 222 420" />
                <path pathLength="1" style={{ animationDelay: "1s" }} d="M272 538C256 530 247 520 243 500M233 512L243 498L256 508" />
              </g>
            )}
          </g>
          <g className={teacher.className} fill="#AA341F" fontSize="38">
            {corrected ? (
              <text x="70" y="543">Check it in the original equation.<tspan x="70" y="585">2 × 6 = 12. Yes!</tspan></text>
            ) : (
              <text x="292" y="578" textAnchor="middle" fontSize="42">{prompt}</text>
            )}
          </g>
        </g>
      </svg>
      <figcaption className="flex items-center justify-between gap-2 text-[15px] lg:px-3 lg:text-white lg:text-base xl:text-lg">
        <span>Sample diagnostic · Physics</span>
        <button type="button" className="min-h-11 text-right font-semibold underline underline-offset-[5px] hover:decoration-2 lg:focus-visible:outline-white"
          onClick={() => setCorrected(!corrected)}>
          {corrected ? "See first attempt" : "See the correction"}
        </button>
        <span role="status" className="sr-only">{explanation}</span>
      </figcaption>
    </figure>
  );
}

export function MethodExample({ stage }: { stage: "Diagnose" | "Rebuild" | "Master" }) {
  const description = {
    Diagnose: "The teacher circles the multiplication sign in a = 12 × 2.",
    Rebuild: prompt,
    Master: "The corrected answer is 12 divided by 2, giving 6 metres per second squared.",
  };

  return (
    <svg viewBox="0 0 380 130" role="img" aria-label={description[stage]}
      className="mx-auto mb-6 block w-full max-w-[440px] -rotate-1 bg-white">
      <path d="M28 96H352" className="stroke-logo-teal/75" strokeWidth="1.5" />
      {stage === "Diagnose" && (
        <>
          <text x="40" y="86" className={pupil.className} fontSize="46" fill="#22396B">a = 12 × 2</text>
          <path className={styles.pen} pathLength="1" transform="translate(20 -22) scale(.88 1)"
            d="M206 62C174 60 164 90 176 110C190 130 230 122 232 94C233 72 216 58 194 62" />
        </>
      )}
      {stage === "Rebuild" && (
        <text x="190" y="84" textAnchor="middle" className={teacher.className} fontSize="33" fill="#AA341F">{prompt}</text>
      )}
      {stage === "Master" && (
        <>
          <text x="30" y="86" className={pupil.className} fontSize="30" fill="#22396B">{answer}</text>
          <path className={styles.pen} pathLength="1" d="M322 66L332 79L358 44" />
        </>
      )}
    </svg>
  );
}
