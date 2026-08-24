import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FeatureStatus = "preview" | "planned";

const FEATURES: {
  title: string;
  body: string;
  status: FeatureStatus;
  icon: "scan" | "text" | "list" | "report" | "monitor" | "briefcase";
}[] = [
  {
    title: "Accessibility analysis",
    body: "Automated checks for contrast, alternative text, form labels, keyboard access and ARIA usage.",
    status: "planned",
    icon: "scan",
  },
  {
    title: "Clear explanations",
    body: "Every finding described in plain language, including who is affected and why it matters.",
    status: "preview",
    icon: "text",
  },
  {
    title: "Prioritised fixes",
    body: "Findings ordered by impact and effort, so the most valuable change is always first.",
    status: "preview",
    icon: "list",
  },
  {
    title: "Detailed reports",
    body: "A shareable report with findings, recommendations and references to the relevant guidelines.",
    status: "planned",
    icon: "report",
  },
  {
    title: "Website monitoring",
    body: "Repeat checks on a schedule so new issues are noticed after every release.",
    status: "planned",
    icon: "monitor",
  },
  {
    title: "Business-friendly reporting",
    body: "A summary written for owners and marketers, not only for developers.",
    status: "planned",
    icon: "briefcase",
  },
];

const ICON_PATHS: Record<string, string> = {
  scan: "M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8m8 0h2.5A1.5 1.5 0 0 1 20 5.5V8m0 8v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16m0-4h16",
  text: "M5 6h14M5 11h11M5 16h8",
  list: "M5 7h2m4 0h8M5 12h2m4 0h8M5 17h2m4 0h8",
  report: "M7 3h7l4 4v14H7zM14 3v4h4M10 13h5M10 17h5",
  monitor: "M4 5h16v10H4zM9 19h6M12 15v4",
  briefcase: "M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16",
};

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-14 md:py-24">
      <div className="af-shell">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to act on accessibility."
          description="AccessForge is in active development. Items marked “planned” describe the product we are building — they are not available yet."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal
              as="li"
              key={feature.title}
              delay={(index % 3) * 0.08}
              className="af-glass af-card-hover flex flex-col rounded-[var(--radius-card)] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-signal-500/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-signal-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={ICON_PATHS[feature.icon]} />
                  </svg>
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase ${
                    feature.status === "preview"
                      ? "border-aqua-400/30 bg-aqua-400/10 text-aqua-400"
                      : "border-white/10 bg-white/[0.04] text-faint"
                  }`}
                >
                  {feature.status === "preview" ? "In preview" : "Planned"}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-chalk">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm text-mute">{feature.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
