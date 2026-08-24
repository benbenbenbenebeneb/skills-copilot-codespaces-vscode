/**
 * Demo scan domain logic.
 *
 * IMPORTANT: nothing here touches the network. The "scan" is a timed,
 * client-side simulation of the product we are building, and every result
 * below is fixed sample data — not a measurement of any real website.
 */

export type ScanStatus = "idle" | "scanning" | "analyzing" | "complete";

export type UrlCheck =
  | { ok: true; href: string; host: string }
  | { ok: false; message: string };

const MAX_INPUT_LENGTH = 200;
const HOSTNAME_PATTERN = /^(?!-)[a-z0-9-]+(\.(?!-)[a-z0-9-]+)+$/i;

/**
 * Validates a user-supplied website address without ever requesting it.
 * A bare domain (`yourwebsite.nl`) is accepted and normalised to https.
 */
export function checkUrl(raw: string): UrlCheck {
  const value = raw.trim();

  if (value.length === 0) {
    return {
      ok: false,
      message: "Enter a website address to start the demo scan.",
    };
  }

  if (value.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      message: `That address is too long — use at most ${MAX_INPUT_LENGTH} characters.`,
    };
  }

  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(value);
  const candidate = hasScheme ? value : `https://${value}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      ok: false,
      message:
        "That does not look like a valid website address. Try https://yourwebsite.nl",
    };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      ok: false,
      message: "Only http:// and https:// addresses are supported.",
    };
  }

  const host = parsed.hostname;
  if (!HOSTNAME_PATTERN.test(host)) {
    return {
      ok: false,
      message:
        "That does not look like a valid website address. Try https://yourwebsite.nl",
    };
  }

  return { ok: true, href: parsed.href, host };
}

/** Status line shown while the simulation runs. */
export const PHASE_LABEL: Record<ScanStatus, string> = {
  idle: "Ready to run the demo",
  scanning: "Scanning website…",
  analyzing: "Checking accessibility…",
  complete: "Analysis complete",
};

/** Phase timeline in ms — total ≈ 2.6s, or ~0.7s with reduced motion. */
export const PHASE_TIMELINE = [
  { at: 0, status: "scanning" as ScanStatus, label: "Scanning website…" },
  {
    at: 950,
    status: "analyzing" as ScanStatus,
    label: "Checking accessibility…",
  },
  { at: 1750, status: "analyzing" as ScanStatus, label: "Analysing results…" },
  { at: 2600, status: "complete" as ScanStatus, label: "Analysis complete" },
];

export const REDUCED_MOTION_SCALE = 0.28;

export type Severity = "high" | "medium";

export type DemoIssue = {
  id: string;
  title: string;
  severity: Severity;
  count: number;
  explanation: string;
  recommendation: string;
  reference: string;
};

/** Fixed sample findings used to illustrate the future report. */
export const DEMO_ISSUES: DemoIssue[] = [
  {
    id: "alt-text",
    title: "Missing alternative text",
    severity: "high",
    count: 3,
    explanation: "Some images do not contain useful alternative text.",
    recommendation:
      "Add meaningful alt text that describes the purpose or content of the image.",
    reference: "WCAG 1.1.1 — Non-text content",
  },
  {
    id: "contrast",
    title: "Insufficient colour contrast",
    severity: "high",
    count: 2,
    explanation:
      "Some text may be difficult to read because the contrast is too low.",
    recommendation:
      "Increase the contrast between foreground and background colours.",
    reference: "WCAG 1.4.3 — Contrast (minimum)",
  },
  {
    id: "labels",
    title: "Missing form labels",
    severity: "medium",
    count: 2,
    explanation: "Some form controls are not clearly associated with labels.",
    recommendation: "Associate each form control with a descriptive label.",
    reference: "WCAG 3.3.2 — Labels or instructions",
  },
];

export const DEMO_REPORT = {
  score: 72,
  critical: 7,
  warnings: 13,
  passed: 91,
  categories: [
    { label: "Accessibility", score: 72 },
    { label: "Performance", score: 81 },
    { label: "SEO", score: 89 },
  ],
} as const;

export const DEMO_DISCLAIMER =
  "Demo analysis — real scanning coming soon. The numbers below are fixed sample data.";
