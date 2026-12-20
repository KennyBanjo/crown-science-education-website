"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { crown } from "@/lib/constants";
import { Arrow } from "@/components/crown/arrow";

const links = [
  { label: "Tuition & fees", href: "/#programmes" },
  { label: "Workbooks", href: "/workbooks" },
  { label: "Meet Taiwo", href: "/#about-taiwo" },
  { label: "Courses", href: "/#courses", mobile: true },
  { label: "Reviews", href: "/#reviews", mobile: true },
  { label: "Book a free call", href: "/consultation", mobile: true },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  return (
    <header
      className="page-container relative z-40"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <nav aria-label="Main" className="flex h-[76px] items-center justify-between gap-4 border-b border-ink min-[851px]:h-24">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/images/crown-logo.png" width={1660} height={1000}
            alt="Crown Science Education" priority className="w-[88px] min-[851px]:w-[106px]" />
        </Link>
        <a className="ml-auto inline-flex items-center gap-1 py-3 text-sm font-medium hover:underline min-[851px]:order-last min-[851px]:ml-0 min-[851px]:gap-2 min-[851px]:text-base"
          href={crown.portalUrl}>
          Family login <Arrow className="-rotate-45" />
        </a>
        <button type="button" ref={menu} aria-controls="menu" aria-expanded={open}
          onClick={() => setOpen(!open)} className="flex items-center gap-2 py-3 text-sm font-medium min-[851px]:hidden">
          {open ? "Close" : "Menu"}
          <svg width="18" height="14" aria-hidden="true">
            <path d={open ? "M3 1l12 12M3 13L15 1" : "M0 3H18M0 11H18"} stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <div id="menu" className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full border-b border-ink bg-cream py-3 font-medium min-[851px]:static min-[851px]:flex min-[851px]:gap-8 min-[851px]:border-0 lg:gap-10`}>
          {links.map(({ href, label, mobile }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : undefined}
              className={`py-3 hover:underline aria-[current=page]:underline ${mobile ? "min-[851px]:hidden" : ""}`}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
