"use client";

import { ScanForm } from "@/components/ScanForm";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="relative scroll-mt-24 overflow-hidden py-16 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[420px] -translate-y-1/2 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(109,140,255,0.16),transparent_70%)]"
      />
      <div className="af-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="af-eyebrow">Free demo</p>
          <h2
            id="final-cta-heading"
            className="af-text-gradient mt-4 text-[clamp(2rem,5.4vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em]"
          >
            Is your website accessible?
          </h2>
          <p className="mt-5 text-lg text-mute">
            Find out what visitors may be struggling with.
          </p>

          <div className="af-glass mt-9 rounded-2xl p-4 text-left sm:p-6">
            <ScanForm
              label="Your website"
              buttonLabel="Check my website"
              hint="Runs the same demo analysis. No request is made to your website."
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
