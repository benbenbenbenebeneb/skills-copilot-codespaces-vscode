import { Logo } from "@/components/ui/Logo";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#privacy", label: "Privacy" },
  { href: "#final-cta", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-12">
      <div className="af-shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] text-chalk uppercase">
              <Logo className="h-6 w-6" />
              AccessForge
            </p>
            <p className="mt-3 text-sm text-mute">
              Website accessibility, made understandable.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block rounded py-1.5 text-sm text-mute transition-colors hover:text-chalk"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="af-hairline my-8" />

        <p id="privacy" className="scroll-mt-24 text-xs text-faint">
          Privacy: this preview has no accounts, no tracking cookies and no
          analytics. The address you type is never sent anywhere — the demo runs
          entirely in your browser.
        </p>

        <div className="mt-6 flex flex-col gap-3 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AccessForge. Early preview — scanning
            is simulated.
          </p>
          <p>Built in the Netherlands.</p>
        </div>
      </div>
    </footer>
  );
}
