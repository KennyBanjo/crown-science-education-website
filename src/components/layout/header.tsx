"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/layout/section-link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { crown } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Availability, BookingLink } from "@/components/crown/booking-link";

const links = [
  { label: "Tuition & fees", href: "/#programmes" },
  { label: "Workbooks", href: "/workbooks" },
  { label: "Meet Taiwo", href: "/#about-taiwo" },
  { label: "Year groups", href: "/#courses", mobile: true },
  { label: "Reviews", href: "/#reviews", mobile: true },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const onConsultation = path === "/consultation";
  const simpleMobileNav = onConsultation || path === "/" || path === "/workbooks" || path.startsWith("/workbooks/");

  return (
    <header className="relative z-40 bg-white">
      <Availability onConsultation={onConsultation} />
      <nav
        aria-label="Main"
        className="page-container relative flex h-[84px] items-center justify-between gap-2 lg:h-[102px]"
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
          <Image src="/images/crown-logo.png" width={1660} height={1000}
            alt="Crown Science Education" priority className={cn("lg:w-[120px]", simpleMobileNav ? "w-[108px]" : "w-[78px] sm:w-[108px]")} />
        </Link>
        <button type="button" ref={menu} aria-controls="menu" aria-expanded={open}
          onClick={() => setOpen(!open)} className="order-last flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-ink px-2 text-[15px] font-semibold sm:px-4 sm:text-base lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
        <div id="menu" className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-168px)] overflow-auto border-b border-ink bg-white py-3 font-medium focus-within:[&_a]:-outline-offset-2 lg:static lg:flex lg:max-h-none lg:flex-1 lg:items-center lg:justify-center lg:gap-6 lg:overflow-visible lg:border-0 lg:py-0 lg:text-lg xl:gap-9`}>
          {links.map(({ href, label, mobile }) => (
            <SectionLink key={href} href={href}
              aria-current={path === href ? "page" : undefined}
              className={`py-3 hover:underline aria-[current=page]:underline ${mobile ? "lg:hidden" : ""}`}>
              {label}
            </SectionLink>
          ))}
          <a className="inline-flex items-center gap-2 py-3 hover:underline" href={crown.portalUrl}>
            Family login
          </a>
        </div>
        <div className={simpleMobileNav ? "hidden lg:block" : undefined}><BookingLink compact onConsultation={onConsultation} /></div>
      </nav>
    </header>
  );
}
