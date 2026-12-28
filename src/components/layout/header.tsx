"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/layout/section-link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { crown } from "@/lib/constants";
import { Arrow } from "@/components/crown/arrow";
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

  return (
    <header className="relative z-40">
      <Availability />
      <nav
        aria-label="Main"
        className="page-container relative flex h-[76px] items-center justify-between gap-2 border-b border-ink lg:h-24"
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
            alt="Crown Science Education" priority className="w-[88px] lg:w-[106px]" />
        </Link>
        <button type="button" ref={menu} aria-controls="menu" aria-expanded={open}
          onClick={() => setOpen(!open)} className="order-last flex min-h-11 min-w-11 items-center justify-end gap-2 text-[15px] font-medium lg:hidden">
          <span className="max-[350px]:sr-only">{open ? "Close" : "Menu"}</span>
          <svg width="18" height="14" aria-hidden="true">
            <path d={open ? "M3 1l12 12M3 13L15 1" : "M0 3H18M0 11H18"} stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <div id="menu" className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-120px)] overflow-auto border-b border-ink bg-cream py-3 font-medium focus-within:[&_a]:-outline-offset-2 lg:static lg:flex lg:max-h-none lg:flex-1 lg:items-center lg:gap-7 lg:overflow-visible lg:border-0 lg:py-0 lg:pl-12 lg:pr-4 xl:gap-10 xl:pl-24`}>
          {links.map(({ href, label, mobile }) => (
            <SectionLink key={href} href={href}
              aria-current={path === href ? "page" : undefined}
              className={`py-3 hover:underline aria-[current=page]:underline ${mobile ? "lg:hidden" : ""}`}>
              {label}
            </SectionLink>
          ))}
          <a className="inline-flex items-center gap-2 py-3 hover:underline lg:ml-auto" href={crown.portalUrl}>
            Family login <Arrow className="-rotate-45" />
          </a>
        </div>
        <BookingLink compact />
      </nav>
    </header>
  );
}
