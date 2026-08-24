"use client";

import dynamic from "next/dynamic";
import { ScanForm } from "@/components/ScanForm";
import { SceneFallback } from "@/components/scene/SceneFallback";
import { useScan } from "@/components/ScanProvider";

const HeroScene = dynamic(() => import("@/components/scene/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

const CHECKS = ["Contrast", "Alt text", "Keyboard", "Forms", "ARIA"];

export function Hero() {
  const { status, label } = useScan();
  const running = status === "scanning" || status === "analyzing";

  return (
    <section
      id="scan"
      className="relative scroll-mt-20 pt-28 pb-8 md:pt-32 md:pb-24"
    >
      <div className="af-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
          <div className="max-w-xl">
            <p className="af-eyebrow flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-aqua-400" />
              Website accessibility
            </p>

            <h1 className="af-text-gradient mt-5 text-[clamp(2.35rem,6vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              Make your website accessible.
            </h1>

            <p className="mt-5 max-w-md text-lg text-mute">
              Find accessibility problems. Understand them. Fix them — with
              clear, actionable recommendations instead of raw error codes.
            </p>

            <div className="af-glass mt-8 rounded-2xl p-4 sm:p-5">
              <ScanForm inputId="scan-url" />
            </div>

            <div
              className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2"
              aria-hidden="true"
            >
              {CHECKS.map((check) => (
                <span
                  key={check}
                  className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-faint uppercase"
                >
                  {check}
                </span>
              ))}
            </div>
          </div>

          <div className="relative -mx-5 overflow-hidden md:mx-0">
            <div className="relative h-[320px] sm:h-[400px] lg:h-[560px]">
              <HeroScene />
            </div>

            <div className="pointer-events-none absolute inset-x-6 bottom-2 flex justify-center lg:inset-x-10">
              <p
                className={`af-glass flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors duration-300 ${
                  running ? "text-signal-300" : "text-faint"
                }`}
              >
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    status === "complete"
                      ? "bg-sev-ok"
                      : running
                        ? "bg-signal-400 motion-safe:animate-pulse"
                        : "bg-white/30"
                  }`}
                />
                {status === "idle" ? "Interactive concept preview" : label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
