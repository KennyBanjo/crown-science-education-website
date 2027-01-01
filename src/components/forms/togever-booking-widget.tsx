"use client";

import { useEffect, useRef, useState } from "react";
import { CallTimeRequest } from "./call-time-request";

const widgetUrl = process.env.NEXT_PUBLIC_TOGEVER_WIDGET_URL || "http://localhost:3000";

export function TogeverBookingWidget() {
  const frame = useRef<HTMLIFrameElement>(null);
  const editing = useRef(false);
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
      // A late reply must not replace a request the parent has started.
      if (!editing.current) setState("ready");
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
        <div role="status" className="min-h-[440px] bg-mist px-5 py-8 sm:min-h-[560px] sm:p-10">
          <p className="font-display text-2xl">Loading appointment times…</p>
          <div aria-hidden="true" className="mt-8 grid grid-cols-7 gap-2 motion-safe:animate-pulse sm:gap-3">
            {Array.from({ length: 35 }, (_, day) => (
              <span key={day} className="aspect-square bg-white" />
            ))}
          </div>
        </div>
      )}
      {state !== "ready" && (
        <div hidden={state !== "slow"}>
          <CallTimeRequest onEdit={() => { editing.current = true; }} retry={() => {
            editing.current = false;
            setState("loading");
            setAttempt(attempt + 1);
          }} />
        </div>
      )}
      <iframe ref={frame} id="togever-booking-iframe"
        className={`w-full border-0 ${state === "ready" ? "block" : "invisible absolute inset-0 h-px"}`}
        title="Book your free consultation" referrerPolicy="strict-origin-when-cross-origin" />
    </div>
  );
}
