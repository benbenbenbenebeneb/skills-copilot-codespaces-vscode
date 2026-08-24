"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "€0",
    cadence: "per scan",
    description: "See where your website stands.",
    features: ["Basic scan", "Accessibility score", "Limited results"],
    cta: "Start free scan",
    action: "scan" as const,
    featured: false,
  },
  {
    id: "report",
    name: "Report",
    price: "€49",
    cadence: "per report",
    description: "The full picture, with fixes ranked by impact.",
    features: [
      "Full accessibility report",
      "Detailed explanations",
      "Prioritised fixes",
      "PDF report",
    ],
    cta: "Get report",
    action: "contact" as const,
    featured: true,
  },
  {
    id: "business",
    name: "Business",
    price: "Custom",
    cadence: "let’s talk",
    description: "For agencies and businesses with several websites.",
    features: [
      "Website fixes",
      "Continuous monitoring",
      "Multiple websites",
      "Custom reporting",
    ],
    cta: "Contact us",
    action: "contact" as const,
    featured: false,
  },
];

export function Pricing() {
  const scrollTo = (id: string, focusId?: string) => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    if (focusId) {
      window.setTimeout(
        () => document.getElementById(focusId)?.focus({ preventScroll: true }),
        500,
      );
    }
  };

  return (
    <section id="pricing" className="scroll-mt-24 py-14 md:py-24">
      <div className="af-shell">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing, once we launch."
          description="Indicative pricing for the product we are building. Nothing can be purchased yet and no payments are processed anywhere on this site."
          align="center"
        />

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <Reveal
              as="li"
              key={plan.id}
              delay={index * 0.08}
              className={`relative flex flex-col rounded-[var(--radius-card)] p-7 ${
                plan.featured
                  ? "af-glass border-signal-400/35 shadow-[0_0_70px_-30px_rgba(109,140,255,0.9)] lg:-mt-4 lg:pb-9"
                  : "af-glass af-card-hover"
              }`}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-7 rounded-full border border-signal-400/40 bg-ink-900 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-signal-300 uppercase">
                  Most useful
                </span>
              ) : null}

              <h3 className="font-mono text-xs tracking-[0.22em] text-mute uppercase">
                {plan.name}
              </h3>

              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-chalk">
                  {plan.price}
                </span>
                <span className="text-sm text-faint">{plan.cadence}</span>
              </p>

              <p className="mt-3 text-sm text-mute">{plan.description}</p>

              <div className="af-hairline my-6" />

              <ul className="flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-chalk/90"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m4 10.5 4 4 8-9" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  plan.action === "scan"
                    ? scrollTo("scan", "scan-url")
                    : scrollTo("final-cta")
                }
                className={`af-btn mt-7 w-full px-5 py-3.5 text-sm ${
                  plan.featured ? "af-btn-primary" : "af-btn-ghost"
                }`}
              >
                {plan.cta}
              </button>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-center text-xs text-faint">
          Prices are indicative and not final. No payment provider is connected
          to this preview.
        </p>
      </div>
    </section>
  );
}
