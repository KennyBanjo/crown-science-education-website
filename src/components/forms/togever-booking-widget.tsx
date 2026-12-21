"use client";

import { useEffect, useRef, useState } from "react";
import { crown } from "@/lib/constants";

const widgetUrl = process.env.NEXT_PUBLIC_TOGEVER_WIDGET_URL || "http://localhost:3000";

export function TogeverBookingWidget() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "slow">("loading");

  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    const url = new URL(`${widgetUrl}/book`);
    url.searchParams.set("embed", "true");
    url.searchParams.set("parentDomain", window.location.hostname);
    const timer = window.setTimeout(() => setState("slow"), 5000);
    const resize = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow || event.origin !== url.origin) return;
      if (event.data?.type !== "togever-booking-resize") return;
      const height = Number(event.data.height);
      if (!Number.isFinite(height) || height <= 0) return;
      iframe.style.height = `${height}px`;
      window.clearTimeout(timer);
      setState("ready");
    };
    // A failed iframe also fires load. The resize message confirms the calendar is running.
    window.addEventListener("message", resize);
    iframe.src = url.href;
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("message", resize);
    };
  }, [attempt]);

  return (
    <div className="relative min-w-0">
      {state === "loading" && (
        <div role="status" className="min-h-[340px] bg-mist p-8">
          Loading appointment times…
          <div aria-hidden="true" className="mt-8 grid grid-cols-7 gap-3 motion-safe:animate-pulse">
            {Array.from({ length: 28 }, (_, day) => (
              <span key={day} className="aspect-square bg-cream" />
            ))}
          </div>
        </div>
      )}
      {state === "slow" && (
        <div role="status" className="space-y-4 bg-mist p-8 md:p-12">
          <h2 className="text-2xl">Arrange a time with Taiwo</h2>
          <p className="text-lg">The calendar hasn’t responded. Email us with a few times that work for you and we’ll arrange your free call.</p>
          <a className="text-link" href={`mailto:${crown.email}?subject=Free%20consultation`}>{crown.email}</a>
          <div className="flex flex-wrap gap-x-6">
            <button type="button" className="text-link" onClick={() => {
              setState("loading");
              setAttempt(attempt + 1);
            }}>Retry calendar</button>
            <button type="button" className="text-link" onClick={() => setState("ready")}>Show calendar anyway</button>
          </div>
        </div>
      )}
      <iframe ref={frame} id="togever-booking-iframe"
        className={`min-h-[600px] w-full border-0 ${state === "ready" ? "block" : "invisible absolute inset-0"}`}
        title="Book your free consultation" referrerPolicy="strict-origin-when-cross-origin" />
    </div>
  );
}
