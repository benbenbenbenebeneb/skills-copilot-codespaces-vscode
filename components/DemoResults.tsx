"use client";

import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_DISCLAIMER, DEMO_REPORT } from "@/lib/demoScan";
import { useScan } from "@/components/ScanProvider";

const PROGRESS: Record<string, number> = {
  idle: 0,
  scanning: 38,
  analyzing: 74,
  complete: 100,
};

function ScoreDial({ score, runKey }: { score: number; runKey: number }) {
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="10"
        />
        <circle
          key={runKey}
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="url(#af-dial)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="motion-safe:[transition:stroke-dashoffset_1.4s_cubic-bezier(0.2,0.7,0.3,1)]"
          style={{ strokeDashoffset: offset }}
        />
        <defs>
          <linearGradient id="af-dial" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4ee0d0" />
            <stop offset="100%" stopColor="#6d8cff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-semibold tracking-tight text-chalk tabular-nums">
          <Counter key={runKey} value={score} />
        </span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">
          / 100
        </span>
      </div>
    </div>
  );
}

export function DemoResults() {
  const { status, target, runId, reset } = useScan();
  const running = status === "scanning" || status === "analyzing";
  const { score, critical, warnings, passed, categories } = DEMO_REPORT;

  const stats = [
    { value: critical, label: "Critical issues", tone: "text-sev-high" },
    { value: warnings, label: "Warnings", tone: "text-sev-med" },
    { value: passed, label: "Checks passed", tone: "text-sev-ok" },
  ];

  const scrollTo = (id: string) => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
  };

  return (
    <section id="report" className="scroll-mt-24 py-10 md:py-20">
      <div className="af-shell">
        <Reveal className="af-glass overflow-hidden rounded-[var(--radius-card)]">
          {/* Panel header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-4 md:px-7">
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-xs tracking-[0.22em] text-chalk uppercase">
                Website report
              </h2>
              <span className="rounded-full border border-signal-400/30 bg-signal-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] text-signal-300 uppercase">
                Demo
              </span>
            </div>
            <p className="font-mono text-[11px] text-faint">
              {target ? (
                <>
                  <span className="text-mute">Requested for </span>
                  {target}
                </>
              ) : (
                "Sample output"
              )}
            </p>
          </div>

          {/* Progress rail */}
          <div className="h-0.5 w-full bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-aqua-400 to-signal-500 transition-[width] duration-700 ease-out"
              style={{ width: `${PROGRESS[status] ?? 0}%` }}
            />
          </div>

          <div className="p-5 md:p-7">
            <p role="status" className="mb-6 text-sm text-mute">
              {running ? (
                <span className="text-signal-300">
                  {status === "scanning"
                    ? "Scanning website…"
                    : "Checking accessibility — analysing results…"}
                </span>
              ) : (
                <>
                  <span className="text-chalk">
                    {status === "complete" ? "Analysis complete. " : ""}
                  </span>
                  {DEMO_DISCLAIMER}
                </>
              )}
            </p>

            <div
              className={`grid gap-8 transition-opacity duration-500 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 ${
                running ? "opacity-55" : "opacity-100"
              }`}
            >
              <div className="flex items-center gap-6">
                <ScoreDial score={score} runKey={runId} />
                <div className="space-y-3">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <p
                        className={`text-2xl font-semibold tabular-nums ${stat.tone}`}
                      >
                        <Counter
                          key={`${stat.label}-${runId}`}
                          value={stat.value}
                        />
                      </p>
                      <p className="text-xs text-faint">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <ul className="space-y-4">
                  {categories.map((category) => (
                    <li key={category.label}>
                      <div className="mb-1.5 flex items-baseline justify-between text-sm">
                        <span className="text-mute">{category.label}</span>
                        <span className="font-mono tabular-nums text-chalk">
                          <Counter
                            key={`${category.label}-${runId}`}
                            value={category.score}
                          />
                        </span>
                      </div>
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full bg-white/6"
                        role="img"
                        aria-label={`${category.label} sample score ${category.score} out of 100`}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-signal-500 to-aqua-400 transition-[width] duration-1000 ease-out"
                          style={{ width: `${running ? 0 : category.score}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Panel footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 px-5 py-4 md:px-7">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => scrollTo("findings")}
                className="af-btn af-btn-primary px-5 py-3 text-sm"
              >
                View sample report
              </button>
              <button
                type="button"
                onClick={() => {
                  reset();
                  scrollTo("scan");
                  window.setTimeout(
                    () =>
                      document
                        .getElementById("scan-url")
                        ?.focus({ preventScroll: true }),
                    500,
                  );
                }}
                className="af-btn af-btn-ghost px-5 py-3 text-sm"
              >
                Run the demo again
              </button>
            </div>
            <p className="font-mono text-[11px] text-faint">
              No request is made to the address you enter.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
