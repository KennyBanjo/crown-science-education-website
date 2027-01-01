"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, animate, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Shared easing: quick start, soft landing. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Turns transform animations off site-wide for people who ask for reduced motion (opacity still fades). */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  // Only animate new arrivals below the fold. Server-rendered content stays visible.
  React.useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add("in-view");
      }
    });
    document.querySelectorAll("main [data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [path]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

type GroupTag = "div" | "ul" | "ol";
type ItemTag = "div" | "li" | "figure";

interface RevealGroupProps extends React.HTMLAttributes<HTMLElement> {
  as?: GroupTag;
  children: React.ReactNode;
}

/** A list whose items arrive one after another when it scrolls into view. Pair with RevealItem. */
export function RevealGroup({ as = "div", className, children, ...rest }: RevealGroupProps) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      {...(rest as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </Tag>
  );
}

interface RevealItemProps extends React.HTMLAttributes<HTMLElement> {
  as?: ItemTag;
  /** Lift slightly on hover (pair with the shadow from `cardHover`). */
  lift?: boolean;
  children: React.ReactNode;
}

export function RevealItem({ as = "div", lift = false, className, children, ...rest }: RevealItemProps) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      variants={itemVariants}
      whileHover={lift ? { y: -4, transition: { duration: 0.3, ease: EASE } } : undefined}
      {...(rest as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </Tag>
  );
}

/** A number that rolls to its new value, e.g. a price. */
export function AnimatedNumber({ value, prefix = "", className }: { value: number; prefix?: string; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const previous = React.useRef(value);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const from = previous.current;
    previous.current = value;
    if (reduceMotion || from === value) {
      node.textContent = `${prefix}${value}`;
      return;
    }
    const controls = animate(from, value, {
      duration: 0.45,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = `${prefix}${Math.round(v)}`;
      },
    });
    return () => controls.stop();
  }, [value, prefix, reduceMotion]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {value}
    </span>
  );
}

/** Settles an image in on first view: a gentle zoom-out and fade inside its rounded frame. */
export function ImageReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div
      ref={ref}
      className={cn("h-full w-full", className)}
      initial={{ opacity: 0, scale: 1.06 }}
      animate={inView ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 1.1, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A check mark that draws itself, for success states. */
export function DrawnCheck({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <motion.path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
      />
    </svg>
  );
}

/** Short fade-and-slide used for inline messages appearing and leaving. */
export const messageMotion = {
  initial: { opacity: 0, y: -4 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.2, ease: EASE },
} as const;

/** Short crossfade for tab panels. */
export const panelMotion = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.22, ease: EASE },
} as const;

/** An inline message (e.g. a field error) that slides in when it has text and out when cleared. */
export function FormMessage({
  children,
  className,
  role,
}: {
  children?: React.ReactNode;
  className?: string;
  role?: string;
}) {
  return (
    <AnimatePresence initial={false}>
      {children ? (
        <motion.p key={String(children)} className={className} role={role} {...messageMotion}>
          {children}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
