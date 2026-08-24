"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SceneFallback } from "@/components/scene/SceneFallback";

const AuditScene = dynamic(() => import("@/components/scene/AuditScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

/** Discrete milestones the marker count steps through as you scroll. */
const STEPS = [7, 5, 3, 1, 0];

export function InteractiveScan() {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  // Only run the second WebGL context while the section is near the viewport.
  const inView = useInView(sectionRef, { margin: "300px 0px 300px 0px" });

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const raw = travel > 0 ? -rect.top / travel : 0;
      // Hold "7 issues" on entry and the resolved state on exit, so neither
      // end depends on hitting the exact first or last scroll pixel.
      const windowed = Math.min(1, Math.max(0, (raw - 0.1) / 0.7));
      setStep(Math.min(STEPS.length - 1, Math.floor(windowed * STEPS.length)));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const unresolved = STEPS[step];
  const done = unresolved === 0;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="audit-heading"
      className="relative h-[190vh] md:h-[240vh]"
    >
      <div className="sticky top-16 flex min-h-[calc(100dvh-4rem)] items-center py-8">
        <div className="af-shell w-full">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="max-w-lg">
              <p className="af-eyebrow">Visual concept</p>
              <h2
                id="audit-heading"
                className="af-text-gradient mt-3 text-[clamp(1.85rem,4.2vw,2.9rem)] leading-[1.1] font-semibold tracking-[-0.025em]"
              >
                Watch the issues disappear.
              </h2>
              <p className="mt-4 text-base text-mute md:text-lg">
                Scroll to step through what an accessibility clean-up looks
                like. This is an illustration of the idea — AccessForge does not
                change your website.
              </p>

              <div className="af-glass mt-8 rounded-2xl p-5">
                <div className="flex items-baseline gap-3">
                  <span
                    className={`text-5xl font-semibold tabular-nums transition-colors duration-500 ${
                      done ? "text-sev-ok" : "text-sev-high"
                    }`}
                  >
                    {unresolved}
                  </span>
                  <span className="af-eyebrow text-mute">
                    {unresolved === 1 ? "issue left" : "issues left"}
                  </span>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/6">
                  <motion.div
                    className={`h-full rounded-full ${
                      done
                        ? "bg-sev-ok"
                        : "bg-gradient-to-r from-sev-high to-sev-med"
                    }`}
                    animate={{ width: `${((7 - unresolved) / 7) * 100}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>

                <p
                  role="status"
                  className={`mt-4 font-mono text-xs tracking-[0.18em] uppercase transition-colors duration-500 ${
                    done ? "text-sev-ok" : "text-faint"
                  }`}
                >
                  {done
                    ? "Accessibility improved"
                    : "Applying recommendations…"}
                </p>
              </div>

              <ol className="mt-5 flex gap-2" aria-hidden="true">
                {STEPS.map((value, index) => (
                  <li
                    key={value}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                      index <= step ? "bg-signal-500/80" : "bg-white/10"
                    }`}
                  />
                ))}
              </ol>
            </div>

            <div className="relative -mx-5 h-[280px] overflow-hidden sm:h-[360px] md:mx-0 lg:h-[520px]">
              {inView ? (
                <AuditScene unresolved={unresolved} />
              ) : (
                <SceneFallback />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
