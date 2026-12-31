"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import styles from "./taiwo-introduction.module.css";

const source = "/videos/taiwo-introduction.mp4";
const preview = "/videos/taiwo-preview.mp4";

function startPreview(video: HTMLVideoElement) {
  if (!video.hasAttribute("src")) video.src = preview;
  // The poster and full film are still available if autoplay is blocked.
  void video.play().catch(() => {});
}

export function TaiwoIntroduction({ duration }: { duration: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const paused = useRef(false);
  const [watching, setWatching] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video || watching || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    let visible = false;

    function updatePreview() {
      if (!video || video.controls) return;
      if (!visible || paused.current || motion.matches || connection?.saveData || document.hidden) {
        video.pause();
        return;
      }
      startPreview(video);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      updatePreview();
    }, { threshold: 0.35 });
    observer.observe(video);
    motion.addEventListener("change", updatePreview);
    document.addEventListener("visibilitychange", updatePreview);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updatePreview);
      document.removeEventListener("visibilitychange", updatePreview);
    };
  }, [watching]);

  function togglePreview() {
    const video = player.current;
    if (!video) return;
    paused.current = !video.paused;
    if (paused.current) video.pause();
    else startPreview(video);
  }

  function watch() {
    const video = player.current;
    if (!video) return;
    setWatching(true);
    video.controls = true;
    video.loop = false;
    video.src = source;
    video.muted = false;
    video.focus({ preventScroll: true });
    void video.play().catch(() => {
      if (video.error) setFailed(true);
    });
  }

  return (
    <section id="meet-taiwo" aria-labelledby="film-heading" tabIndex={-1}
      className="!scroll-mt-0 bg-ink text-white outline-none">
      <div className={`page-container flex flex-col gap-7 lg:gap-9 ${styles.layout}`}>
        <div data-reveal="" className="grid items-end gap-4 md:grid-cols-[1fr_40%]">
          <div>
            <p className="eyebrow mb-3 text-marigold">A message for parents</p>
            <h2 id="film-heading" className="home-heading">Meet Taiwo Adeyemi.</h2>
          </div>
          <p className="text-pretty text-lg leading-snug lg:text-xl">
            When you say “Go and revise”, does your child know where to start? Taiwo explains how Independent Study works.
          </p>
        </div>
        <div className="relative [container-type:inline-size]">
          <video ref={player} muted={!watching} loop={!watching} controls={watching} playsInline preload="none"
            poster="/videos/taiwo-poster.jpg" aria-label="Taiwo introduces Crown Science Education"
            className="aspect-video w-full rounded-lg bg-black focus-visible:outline-marigold"
            onPlaying={() => setPreviewing(true)} onPause={() => setPreviewing(false)}
            onError={() => { if (watching) setFailed(true); }} />
          {!watching && (
            <div className={styles.controls}>
              <button type="button" onClick={watch}
                className="group cursor-pointer before:absolute before:inset-0 focus-visible:outline-white">
                <span className="relative inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-marigold px-4 font-semibold text-black group-hover:bg-white motion-safe:transition-colors max-[340px]:gap-2 max-[340px]:px-3 max-[340px]:text-[15px]">
                  <Volume2 size={20} aria-hidden="true" /> Watch with sound
                  <span className={`${styles.duration} font-normal tabular-nums`}>{duration}</span>
                </span>
              </button>
              <button type="button" aria-label={previewing ? "Pause preview" : "Play preview"}
                onClick={togglePreview}
                className="pressable relative grid size-11 place-items-center rounded-full border border-white/70 bg-black/75 hover:bg-black focus-visible:outline-white">
                {previewing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
              </button>
            </div>
          )}
          {failed && (
            <p role="alert" className="mt-4">
              Video unavailable. <a className="underline focus-visible:outline-white" href={source}>Open the original video</a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
