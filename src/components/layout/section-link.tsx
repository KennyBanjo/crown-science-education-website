"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactNode, type RefObject } from "react";

const PendingSection = createContext<RefObject<URL | null> | null>(null);

function scrollToSection(hash: string) {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return;

  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start",
  });
}

// The layout survives route changes. Only scroll after a section link was
// followed, leaving initial loads and browser history restoration alone.
export function SectionNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const pending = useRef<URL | null>(null);

  useLayoutEffect(() => {
    const destination = pending.current;
    pending.current = null;
    if (destination?.pathname === pathname) scrollToSection(destination.hash);
  }, [pathname]);

  return <PendingSection.Provider value={pending}>{children}</PendingSection.Provider>;
}

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href" | "scroll" | "onNavigate"> & { href: string };

export function SectionLink({ href, ...props }: SectionLinkProps) {
  const pending = useContext(PendingSection);
  if (!pending || !href.includes("#")) return <Link href={href} {...props} />;

  // Let Next handle the URL and history without its instant route scroll.
  return (
    <Link {...props} href={href} scroll={false} onNavigate={() => {
      const destination = new URL(href, window.location.href);
      if (destination.pathname === window.location.pathname) {
        pending.current = null;
        scrollToSection(destination.hash);
      } else {
        pending.current = destination;
      }
    }} />
  );
}
