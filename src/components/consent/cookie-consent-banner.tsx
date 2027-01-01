"use client";

import Link from "next/link";
import { useCookieConsent } from "@/lib/consent/use-cookie-consent";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function CookieConsentBanner() {
  const { consentStatus, acceptCookies, rejectCookies } = useCookieConsent();
  const [visible, setVisible] = useState(false);
  useEffect(() => setVisible(true), []);
  if (!visible || consentStatus !== "pending") return null;

  return (
    <aside aria-label="Cookie preferences" className="sticky bottom-0 z-50 border-t border-line bg-cream">
      <div className="page-container flex flex-wrap items-center justify-between gap-2 py-3 text-base md:gap-4 md:py-4">
        <p className="pr-10">We use optional analytics cookies to understand how you use the site.{" "}
          <Link href="/privacy" className="inline-flex min-h-11 items-center underline">Privacy policy</Link>
        </p>
        <div className="flex flex-wrap items-center gap-2 md:pr-8">
          <Button variant="outline" size="sm" className="h-11 px-2.5 text-[15px] sm:px-3" onClick={rejectCookies}>Reject</Button>
          <Button size="sm" className="h-11 px-2.5 text-[15px] sm:px-3" onClick={acceptCookies}>Accept cookies</Button>
          <Link href="/cookie-preferences" className="inline-flex min-h-11 items-center underline">Manage</Link>
        </div>
        <button type="button" aria-label="Close banner" onClick={() => setVisible(false)}
          className="absolute right-1 top-1 h-11 w-11 text-2xl md:top-3">×</button>
      </div>
    </aside>
  );
}
