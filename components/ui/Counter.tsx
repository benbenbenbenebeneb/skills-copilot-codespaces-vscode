"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type CounterProps = {
  value: number;
  duration?: number;
  className?: string;
  /** Rendered after the number, e.g. "/100". */
  suffix?: string;
};

/** Counts up to `value` once in view; jumps straight to it under reduced motion. */
export function Counter({
  value,
  duration = 1100,
  className,
  suffix,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  // Always starts at 0 so the server and client markup agree.
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    // Reduced motion simply lands on the final value in the first frame.
    const span = reduceMotion ? 0 : duration;
    let frame = 0;
    const started = performance.now();

    const tick = (now: number) => {
      const progress = span === 0 ? 1 : Math.min((now - started) / span, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -9 * progress);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
      {suffix}
    </span>
  );
}
