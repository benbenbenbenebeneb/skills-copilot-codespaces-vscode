# AccessForge

**Website accessibility, made understandable.**

A production-quality visual MVP for AccessForge — a product that will help small
and medium-sized businesses find accessibility problems on their website and
understand exactly how to fix them.

> **This build contains no real scanner.** The scan on the landing page is a
> timed, client-side simulation that illustrates the future product. It never
> contacts the address a visitor types, and every number in the report is fixed
> sample data. The interface says so in several places.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint (next/core-web-vitals + next/typescript)
```

No environment variables and no API keys are required — there is no `.env` file
to create and no backend to configure.

## Tech stack

| Layer     | Choice                                               |
| --------- | ---------------------------------------------------- |
| Framework | Next.js 16 (App Router, React 19, Turbopack)         |
| Language  | TypeScript (strict)                                  |
| Styling   | Tailwind CSS v4 (`@theme` design tokens)             |
| 3D        | React Three Fiber 9 + three.js + `@react-three/drei` |
| Motion    | Framer Motion 12                                     |

## Structure

```
app/
  layout.tsx        Fonts, metadata, viewport
  page.tsx          Section composition
  globals.css       Design tokens, glass/button primitives, reduced motion
  icon.svg          Favicon

components/
  Navbar.tsx        Sticky nav; opaque on scroll; mobile menu
  Hero.tsx          Headline, URL input, 3D scene
  ScanForm.tsx      Shared URL input + validation (hero and final CTA)
  ScanProvider.tsx  Demo scan state machine (context)
  DemoResults.tsx   Glass report panel with animated counters
  ProblemCards.tsx  Three sample findings
  HowItWorks.tsx    Scan → Understand → Fix
  InteractiveScan.tsx  Scroll-driven "7 → 0 issues" 3D section
  Features.tsx      Feature grid, labelled "in preview" / "planned"
  Pricing.tsx       Free / Report / Business (indicative, no payments)
  TrustSection.tsx  Approach, no fabricated social proof
  FinalCTA.tsx      Second scan entry point
  Footer.tsx        Links and privacy note
  scene/            R3F canvas, 3D website model, beam, markers, fallback
  ui/               Reveal, Counter, SectionHeading, Logo

lib/
  demoScan.ts       URL validation, phase timeline, sample report data
  useDeviceTier.ts  Device-quality hint and WebGL capability check
```

## How the demo scan works

1. The visitor types an address. `checkUrl()` validates it locally — a bare
   domain is normalised to `https://`, and anything that is not `http`/`https`
   with a plausible hostname is rejected with an accessible error message.
2. `ScanProvider` walks a fixed timeline: `idle → scanning → analyzing →
complete`, roughly 2.6s (about 0.7s when the visitor prefers reduced motion).
3. The 3D scene sweeps a scanning beam while the state is active; the report
   panel shows progress and then reveals the fixed sample results.

No request of any kind leaves the browser. There are no API routes, so there is
no server-side fetching of user-supplied URLs and no SSRF surface.

## Performance and resilience

- Both 3D scenes are lazy-loaded (`next/dynamic`, client-only).
- Rendering stops completely (`frameloop="never"`) while a canvas is off-screen,
  and the second canvas unmounts entirely when its section is far away.
- Device-aware quality: phones and touch devices get a lower pixel ratio, no
  antialiasing, fewer markers, no particles and a simplified model.
- Shared geometry and a small material set keep the scene at roughly 55 draw
  calls on desktop and 39 on mobile.
- If WebGL is unavailable or the renderer throws, an error boundary swaps in a
  static CSS mock of the same interface. The page and the demo stay fully usable.

## Accessibility

The site is built to the standard the product is about:

- Semantic landmarks, a skip link and an uninterrupted `h1 → h2 → h3` order.
- Every form control has a visible label; errors are announced via `role="alert"`.
- Visible focus rings on all interactive elements; the whole demo is operable
  from the keyboard.
- `prefers-reduced-motion` removes movement (3D float, pointer parallax, marker
  pulse, reveal translation) and shortens the demo timeline.
- Verified with axe-core (WCAG 2.1 A/AA + best practice): **0 violations** on
  desktop and mobile, in idle, error, scanning and complete states.

## Deployment

The app is a static-friendly Next.js build with no server-side data, no secrets
and no machine-specific paths, so it can be deployed to Vercel as-is. Nothing is
deployed automatically.

---

<sub>This repository started from a GitHub Skills template; the exercise content
has been replaced by the AccessForge application.</sub>
