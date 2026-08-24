import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Scan",
    body: "Enter your website URL.",
    detail:
      "One address is all we need to start. No installation, no code changes.",
  },
  {
    number: "02",
    title: "Understand",
    body: "See what is wrong and why it matters.",
    detail:
      "Every finding is explained in plain language, with the visitors it affects.",
  },
  {
    number: "03",
    title: "Fix",
    body: "Get clear recommendations for fixing the problems.",
    detail:
      "Issues are prioritised so you know what to hand to your developer first.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-14 md:py-24">
      <div className="af-shell">
        <SectionHeading
          eyebrow="How it works"
          title="From URL to a plan in three steps."
          description="AccessForge is being built around one simple flow: scan, understand, fix."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 0.1}
              className="af-glass af-card-hover relative overflow-hidden rounded-[var(--radius-card)] p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-3 font-mono text-[5.5rem] leading-none font-medium text-white/[0.045]"
              >
                {step.number}
              </span>
              <p className="af-eyebrow">Step {step.number}</p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-chalk">
                {step.title}
              </h3>
              <p className="mt-3 text-base text-chalk/85">{step.body}</p>
              <p className="mt-3 text-sm text-mute">{step.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
