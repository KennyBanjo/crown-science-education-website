"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/layout/section-link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { crown } from "@/lib/constants";
import { Availability, PrimaryLink } from "@/components/crown/booking-link";

const links = [
  { label: "Independent study", href: "/independent-study" },
  { label: "One-to-one", href: "/one-to-one" },
  { label: "Masterclasses", href: "/masterclasses" },
  { label: "Workbooks", href: "/workbooks" },
  { label: "Your tutor", href: "/#about-taiwo" },
  { label: "Book a consultation", href: "/consultation", mobile: true },
  { label: "Reviews", href: "/#reviews", mobile: true },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  return (
    <header className="relative z-40 bg-white">
      <Availability />
      <nav
        aria-label="Main"
        className="page-container relative flex h-[84px] items-center justify-between gap-2 min-[1140px]:h-[102px]"
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            menu.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
      >
        <Link href="/" className="flex min-h-11 items-center">
          <Image src="/images/crown-logo.png" width={800} height={400}
            alt="Crown Science Education" priority className="w-[108px] min-[1140px]:w-[120px]" />
        </Link>
        <button type="button" ref={menu} aria-controls="menu" aria-expanded={open}
          onClick={() => setOpen(!open)} className="order-last flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-ink px-2 text-[15px] font-semibold sm:px-4 sm:text-base min-[1140px]:hidden">
          {open ? "Close" : "Menu"}
        </button>
        <div id="menu" className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-168px)] overflow-auto border-b border-ink bg-white py-3 font-medium focus-within:[&_a]:-outline-offset-2 min-[1140px]:static min-[1140px]:flex min-[1140px]:max-h-none min-[1140px]:flex-1 min-[1140px]:items-center min-[1140px]:justify-center min-[1140px]:gap-4 min-[1140px]:whitespace-nowrap min-[1140px]:overflow-visible min-[1140px]:border-0 min-[1140px]:py-0 xl:gap-6 xl:text-lg`}>
          {links.map(({ href, label, mobile }) => (
            <SectionLink key={href} href={href}
              aria-current={path === href ? "page" : undefined}
              className={`py-3 hover:underline aria-[current=page]:underline ${mobile ? "min-[1140px]:hidden" : ""}`}>
              {label}
            </SectionLink>
          ))}
          <a className="inline-flex items-center gap-2 py-3 hover:underline" href={crown.portalUrl}>
            Portal login
          </a>
        </div>
        <div className="hidden min-[1140px]:block">
          {path === "/consultation" ? (
            <PrimaryLink compact href="#book">Book a consultation</PrimaryLink>
          ) : (
            <PrimaryLink compact href={path === "/independent-study" ? "#prices" : "/independent-study"}>Start in February</PrimaryLink>
          )}
        </div>
      </nav>
    </header>
  );
}
