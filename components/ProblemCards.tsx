import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DEMO_ISSUES, type Severity } from "@/lib/demoScan";

const SEVERITY_STYLE: Record<
  Severity,
  { chip: string; label: string; dot: string }
> = {
  high: {
    chip: "border-sev-high/30 bg-sev-high/10 text-sev-high",
    label: "High",
    dot: "bg-sev-high",
  },
  medium: {
    chip: "border-sev-med/30 bg-sev-med/10 text-sev-med",
    label: "Medium",
    dot: "bg-sev-med",
  },
};

export function ProblemCards() {
  return (
    <section id="findings" className="scroll-mt-24 py-14 md:py-20">
      <div className="af-shell">
        <SectionHeading
          eyebrow="Sample findings"
          title="What did we find?"
          description="Three examples of the kind of issue the report will describe — what it is, why it matters, and what to change. These are demo findings, not results from a real scan."
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {DEMO_ISSUES.map((issue, index) => {
            const severity = SEVERITY_STYLE[issue.severity];
            return (
              <Reveal
                as="li"
                key={issue.id}
                delay={index * 0.08}
                className="af-glass af-card-hover flex flex-col rounded-[var(--radius-card)] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase ${severity.chip}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${severity.dot}`}
                    />
                    {severity.label}
                  </span>
                  <span className="font-mono text-[11px] text-faint tabular-nums">
                    {issue.count} instances
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-chalk">
                  {issue.title}
                </h3>
                <p className="mt-2.5 text-sm text-mute">{issue.explanation}</p>

                <div className="af-hairline my-5" />

                <p className="af-eyebrow text-faint">Recommendation</p>
                <p className="mt-2 text-sm text-chalk/90">
                  {issue.recommendation}
                </p>

                <p className="mt-5 font-mono text-[11px] text-faint">
                  {issue.reference}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
