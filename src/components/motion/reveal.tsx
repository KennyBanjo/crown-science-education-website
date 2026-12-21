"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

export function Reveal({ children, className }: RevealProps) {
  const reduceMotion = useReducedMotion();

  const initial = { opacity: 0 };
  const whileInView = { opacity: 1 };

  return (
    <motion.div
      className={cn(className)}
      initial={initial}
      whileInView={whileInView}
      transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: EASE }}
      viewport={{ once: true, amount: "some" }}
    >
      {children}
    </motion.div>
  );
}
