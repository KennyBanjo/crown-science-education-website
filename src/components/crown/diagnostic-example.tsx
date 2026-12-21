"use client";

import { useState } from "react";
import { Arrow } from "./arrow";
import styles from "./diagnostic-example.module.css";

export function DiagnosticExample() {
  const [corrected, setCorrected] = useState(false);
  const explanation = corrected
    ? "Dividing both sides by 2 gives an acceleration of 6 metres per second squared. Check by multiplying 2 by 6 to get 12."
    : "The pupil correctly writes F = ma and 12 = 2 times a, but then multiplies 12 by 2. The teacher circles the multiplication sign and asks what undoes multiplying by 2.";

  return (
    <figure className="min-w-0">
      <div className={styles.desk}>
        <div className={styles.paper}>
          <svg viewBox="0 0 470 500" role="img" className="block w-full bg-[#fffefa] font-sans"
            aria-label={`Sample GCSE physics question. A 2 kg trolley has a resultant force of 12 N. Find its acceleration. ${explanation}`}>
            <defs>
              <pattern id="ruled" width="4" height="54" patternUnits="userSpaceOnUse" y="230">
                <path d="M0 0h4" className="stroke-logo-teal" strokeWidth="1.6" />
              </pattern>
              <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse">
                <path d="M0 7 7 0" className="stroke-ink-muted" />
              </pattern>
            </defs>
            <g className="fill-ink" fontWeight="600" fontSize="15">
              <text x="30" y="38" letterSpacing=".6">CROWN SCIENCE EDUCATION</text>
              <text x="440" y="38" textAnchor="end">GCSE Physics</text>
              <path d="M30 50h410" className="stroke-ink" strokeWidth="1.8" />
              <text x="30" y="85" fontSize="19">04</text>
              <text x="72" y="85" fontSize="18" fontWeight="400">
                A trolley of mass 2 kg has a resultant force
                <tspan x="72" dy="24">of 12 N acting on it. Find its acceleration.</tspan>
              </text>
              <g className="stroke-ink" strokeWidth="2" fill="none">
                <path d="M93 202H375M123 184h119v-41H123Z" className="fill-mist" />
                <path d="M242 164h89" />
                <path d="m331 164-12-5v10Z" className="fill-ink" />
                <circle cx="146" cy="193" r="9" />
                <circle cx="219" cy="193" r="9" />
              </g>
              <path d="M93 203h282v7H93Z" fill="url(#hatch)" />
              <text x="166" y="170" fontSize="18">2 kg</text>
              <text x="269" y="154" fontSize="18">12 N</text>
            </g>
            <path d="M30 227h410v170H30Z" fill="url(#ruled)" />
            <g fontFamily="Bradley Hand, Segoe Print, Georgia, serif" fontSize="34">
              <g fill="#1f3658" transform="rotate(-1 190 320)">
                <text x="78" y="274">F = m a</text>
                <text x="72" y="329">12 = 2 × a</text>
                <text x="77" y="381" textLength="101" lengthAdjust="spacingAndGlyphs">a = 12</text>
                <text x="201" y="381" textAnchor="middle">{corrected ? "÷" : "×"}</text>
                <text x="224" y="381" textLength={corrected ? 146 : 168} lengthAdjust="spacingAndGlyphs">
                  {corrected ? "2 = 6 m/s²" : "2 = 24 m/s²"}
                </text>
              </g>
              <g fill="none" stroke="#b03620" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
                <path d="m226 261q8 5 10 13 10-18 33-37M264 314q6 3 9 13 8-17 28-33" />
                {corrected ? (
                  <path className={styles.tick} pathLength="1" d="m388 367q8 5 10 13 10-18 33-37" />
                ) : (
                  <path transform="translate(8 0)" d="M201 351c-27-10-42 27-20 40 24 13 43-36 13-41M246 424q-39 0-47-27m-4 9 4-11 11 7" />
                )}
              </g>
              <g fill="#aa341f" fontSize="23" textAnchor="middle">
                {corrected ? (
                  <text x="235" y="448">Check it in the original equation.<tspan x="235" dy="29">2 × 6 = 12. Yes!</tspan></text>
                ) : (
                  <text x="235" y="461">What undoes multiplying by 2?</text>
                )}
              </g>
            </g>
          </svg>
        </div>
      </div>
      <figcaption className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-[15px] text-ink-muted md:mt-2">
        Sample diagnostic · Physics
        <button type="button" className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:underline"
          onClick={() => setCorrected(!corrected)}>
          {corrected ? "See first attempt" : "See the correction"}
          <Arrow className={corrected ? "rotate-180" : ""} />
        </button>
        <span role="status" className="sr-only">{explanation}</span>
      </figcaption>
    </figure>
  );
}
