"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { crown } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "How it works", href: "/#how-it-works" },
  { name: "Programmes", href: "/#programmes" },
  { name: "Courses", href: "/#courses" },
  { name: "About Taiwo", href: "/#about-taiwo" },
  { name: "Reviews", href: "/#reviews" },
  { name: "Workbooks", href: "/workbooks" },
  { name: "Blog", href: "/blog" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <div className="bg-petrol-soft px-4 py-2.5 text-center text-[15px] leading-6 text-white">
        Science and Maths: next places open February half term 2027. Places
        are limited, so{" "}
        <Link
          href="/consultation"
          className="font-semibold text-[#FFDDB2] underline underline-offset-4 transition-colors hover:text-marigold"
        >
          join the waiting list
        </Link>
        .
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-sm transition-shadow duration-200",
          scrolled && "shadow-[0_1px_0_rgba(28,27,29,0.08)]"
        )}
      >
        <nav aria-label="Primary" className="page-container">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" className="flex shrink-0 items-center gap-3">
              <Image
                src="/images/crown-logo.png"
                alt="Crown Science Education"
                width={1660}
                height={1000}
                className="h-11 w-auto"
                priority
              />
              <span className="hidden border-l border-line pl-3 text-[13px] font-medium leading-[18px] text-ink-muted sm:inline lg:hidden xl:inline">
                GCSE Science &amp; Maths
              </span>
            </Link>

            <div className="hidden items-center gap-5 lg:flex xl:gap-6">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "whitespace-nowrap text-[15px] transition-colors duration-200 hover:text-petrol",
                      active
                        ? "font-semibold text-petrol underline decoration-[#EEB45B] decoration-2 underline-offset-8"
                        : "text-ink-muted"
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="hidden shrink-0 items-center gap-4 md:flex">
              <Link
                href={crown.portalUrl}
                className="whitespace-nowrap text-[15px] text-ink-muted transition-colors duration-200 hover:text-petrol"
              >
                Portal login
              </Link>
              <Button asChild>
                <Link href="/consultation">Book a consultation</Link>
              </Button>
            </div>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span className="sr-only">
                {mobileMenuOpen ? "Close menu" : "Open menu"}
              </span>
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              className="border-t border-line bg-cream lg:hidden"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="page-container max-h-[calc(100dvh-5rem)] space-y-4 overflow-y-auto py-6">
                <div className="flex flex-col gap-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="py-2 text-[17px] text-ink-muted hover:text-petrol"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Link
                    href={crown.portalUrl}
                    className="py-2 text-[17px] text-ink-muted hover:text-petrol"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Portal login
                  </Link>
                </div>
                <Button className="w-full" size="lg" asChild>
                  <Link href="/consultation" onClick={() => setMobileMenuOpen(false)}>
                    Book a consultation
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
