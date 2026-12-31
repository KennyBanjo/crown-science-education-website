"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/layout/section-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { crown } from "@/lib/constants";
import { Arrow } from "@/components/crown/arrow";
import { CrownMark } from "@/components/crown/crown-mark";
import { PrimaryLink } from "@/components/crown/booking-link";

const consultation = { label: "Book a consultation", href: "/consultation" };

function bookingHref(path: string) {
  return path === consultation.href ? "#book" : consultation.href;
}

const links = [
  { label: "Independent study", href: "/independent-study" },
  { label: "One-to-one", href: "/one-to-one" },
  { label: "Masterclasses", href: "/masterclasses" },
  { label: "Workbooks", href: "/workbooks" },
  { label: "Your tutor", href: "/#about-taiwo" },
  { label: "Blog", href: "/blog" },
];

const mobileLinks = [
  ...links,
  consultation,
  { label: "Reviews", href: "/#reviews" },
];

const menuButton = "pressable flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-ink px-2 text-[15px] font-semibold sm:px-4 sm:text-base";

function Logo() {
  return (
    <Link href="/" className="flex min-h-11 items-center">
      <Image src="/images/crown-logo.png" width={800} height={400}
        alt="Crown Science Education" priority className="w-[108px] min-[1140px]:w-[120px]" />
    </Link>
  );
}

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname();
  const linkClass = mobile
    ? "flex items-center justify-between gap-4 py-3 hover:underline aria-[current=page]:underline"
    : "link-underline py-3";
  return (
    <>
      {(mobile ? mobileLinks : links).map(({ href, label }) => (
        <SectionLink key={href} href={href === consultation.href ? bookingHref(path) : href}
          aria-current={path === href ? "page" : undefined}
          className={linkClass}>
          {label}
          {mobile && <Arrow />}
        </SectionLink>
      ))}
      <a className={linkClass} href={crown.portalUrl}>
        Portal login
        {mobile && <Arrow className="-rotate-45" />}
      </a>
    </>
  );
}

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const menuLinks = useRef<HTMLElement>(null);
  const path = usePathname();

  function openMenu() {
    menu.current?.showModal();
    menuLinks.current?.scrollTo(0, 0);
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1140px)");
    const closeMenu = () => menu.current?.close();
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgb(17_17_17/0.1)]">
      <nav aria-label="Main" className="page-container flex h-[var(--nav-height)] items-center justify-between gap-2">
        <Logo />
        <button type="button" aria-controls="menu" aria-haspopup="dialog"
          onClick={openMenu} className={`${menuButton} min-[1140px]:hidden`}>
          Menu
        </button>
        <div className="hidden flex-1 items-center justify-center gap-3 whitespace-nowrap text-[15px] font-medium min-[1140px]:flex min-[1200px]:gap-4 min-[1200px]:text-base xl:text-lg min-[1340px]:gap-6">
          <NavigationLinks />
        </div>
        <div className="hidden shrink-0 whitespace-nowrap min-[1140px]:block">
          <PrimaryLink compact href={bookingHref(path)}>
            {consultation.label}
            <CrownMark className="w-7" />
          </PrimaryLink>
        </div>
      </nav>

      <dialog id="menu" ref={menu} aria-label="Main menu"
        className="crown-dialog fixed inset-x-0 top-0 bottom-auto m-0 max-h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-white open:flex p-0 text-ink backdrop:bg-black/40"
        onClickCapture={(event) => {
          // Release focus before section links move it to their destination.
          if (event.target === event.currentTarget || (event.target instanceof Element && event.target.closest("a"))) {
            event.currentTarget.close();
          }
        }}>
        <div className="shrink-0 border-b border-line">
          <div className="page-container flex h-[var(--nav-height)] items-center justify-between">
            <button type="button" className={`${menuButton} order-last`} onClick={() => menu.current?.close()}>
              Close
            </button>
            <Logo />
          </div>
        </div>
        <nav ref={menuLinks} aria-label="Main" className="overflow-y-auto overscroll-contain pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="page-container divide-y divide-logo-teal/60 text-lg font-medium [&_a]:-outline-offset-2">
            <NavigationLinks mobile />
          </div>
        </nav>
      </dialog>
    </header>
  );
}
