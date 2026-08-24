import { Reveal } from "@/components/ui/Reveal";

const POINTS = [
  {
    title: "Clear technical findings",
    body: "Each check states exactly which element is involved and what was detected.",
  },
  {
    title: "Understandable explanations",
    body: "Written so a business owner can follow along, not only a developer.",
  },
  {
    title: "Actionable recommendations",
    body: "Every finding ends with a concrete change you can hand to whoever builds your site.",
  },
];

export function TrustSection() {
  return (
    <section aria-labelledby="trust-heading" className="py-14 md:py-24">
      <div className="af-shell">
        <div className="af-glass overflow-hidden rounded-[var(--radius-card)] p-7 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <Reveal>
              <p className="af-eyebrow">Our approach</p>
              <h2
                id="trust-heading"
                className="af-text-gradient mt-3 text-[clamp(1.7rem,3.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.025em]"
              >
                Built to make accessibility understandable.
              </h2>
              <p className="mt-4 text-base text-mute">
                Accessibility tooling usually produces a wall of error codes.
                AccessForge is being built to explain what those errors mean for
                the people visiting your website.
              </p>
            </Reveal>

            <ul className="space-y-4">
              {POINTS.map((point, index) => (
                <Reveal
                  as="li"
                  key={point.title}
                  delay={index * 0.08}
                  className="flex gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-aqua-400/30 bg-aqua-400/10"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-3.5 w-3.5 text-aqua-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4 10.5 4 4 8-9" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-chalk">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-mute">{point.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
