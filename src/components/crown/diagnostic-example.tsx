"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import worksheet from "@/images/marked-gcse-physics.jpeg";
import styles from "./diagnostic-example.module.css";

const description = "GCSE Physics question about finding the depth of a crack in steel using ultrasound. The teacher ticks the time calculation and reminds the pupil to divide the distance by two for the return journey. The corrected depth is 0.018 m.";

export function DiagnosticExample() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <figure>
      <button type="button" className={styles.preview} onClick={() => viewer.current?.showModal()}
        aria-label="Enlarge marked GCSE Physics worksheet" aria-haspopup="dialog">
        <Image src={worksheet} alt={description} priority unoptimized className="h-auto w-full" />
        <span className="mt-4 flex min-h-11 items-center justify-between gap-2 text-[15px] lg:text-base xl:text-lg">
          <span>GCSE Physics</span>
          <span className="font-semibold underline underline-offset-[5px]">Enlarge worksheet</span>
        </span>
      </button>

      <dialog ref={viewer} aria-label="Marked GCSE Physics worksheet" onClose={() => setZoomed(false)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="crown-dialog m-auto max-h-[96dvh] max-w-[96vw] bg-white p-0 text-ink backdrop:bg-black/75">
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-1">
          <button type="button" className="text-link" onClick={() => viewer.current?.close()}>Close</button>
          <button type="button" className="text-link" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? "Fit to screen" : "Zoom in"}
          </button>
        </div>
        <div className={styles.sheet} tabIndex={0}>
          <Image src={worksheet} alt={description} unoptimized loading="eager"
            className={zoomed ? "max-w-none" : "h-auto w-full"} />
        </div>
      </dialog>
    </figure>
  );
}
