"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ELEMENTS = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. */
  distance?: number;
  as?: keyof typeof ELEMENTS;
};

/**
 * Subtle scroll-in reveal. The translation is dropped automatically for
 * visitors who prefer reduced motion — see <MotionConfig reducedMotion="user">
 * in ScanProvider — while the markup stays identical between server and client.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 22,
  as = "div",
}: RevealProps) {
  const Component = ELEMENTS[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 0.65, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}
