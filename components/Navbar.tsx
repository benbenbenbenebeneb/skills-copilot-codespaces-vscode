"use client";

import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(false), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const focusScanInput = useCallback(() => {
    setOpen(false);
    const input = document.getElementById("scan-url");
    const section = document.getElementById("scan");
    section?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    window.setTimeout(() => input?.focus({ preventScroll: true }), 500);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/8 bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-ink-950/25 backdrop-blur-sm"
      }`}
    >
      <nav aria-label="Main" className="af-shell">
        <div className="flex h-16 items-center justify-between gap-4 md:h-18">
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-md py-2.5 text-sm font-semibold tracking-[0.14em] text-chalk uppercase"
          >
            <Logo className="h-6 w-6" />
            AccessForge
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm text-mute transition-colors hover:text-chalk"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              className="af-btn af-btn-ghost px-4 py-2 text-sm"
              onClick={() => setNotice(true)}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={focusScanInput}
              className="af-btn af-btn-primary px-4 py-2 text-sm"
            >
              Start free scan
            </button>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="af-btn af-btn-ghost h-10 w-10 md:hidden"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-4.5">
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 block h-px w-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-transform duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>

        <p
          role="status"
          className={`overflow-hidden text-right text-xs text-mute transition-all duration-300 ${
            notice ? "max-h-10 pb-3 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {notice
            ? "Accounts are not part of this preview yet — the demo scan runs without one."
            : ""}
        </p>

        <div id="mobile-nav" hidden={!open} className="pb-4 md:hidden">
          <ul className="af-glass flex flex-col gap-1 rounded-2xl p-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm text-mute transition-colors hover:bg-white/5 hover:text-chalk"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-1 grid gap-2 p-1">
              <button
                type="button"
                className="af-btn af-btn-ghost w-full px-4 py-3 text-sm"
                onClick={() => {
                  setOpen(false);
                  setNotice(true);
                }}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={focusScanInput}
                className="af-btn af-btn-primary w-full px-4 py-3 text-sm"
              >
                Start free scan
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
