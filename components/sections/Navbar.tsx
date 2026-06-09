"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button, Container, Logo } from "@/components/ui/primitives";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-200",
        scrolled || open
          ? "border-b border-line bg-white/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-cream hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={nav.secondary.href}
            className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink-700 transition-colors hover:bg-cream hover:text-ink"
          >
            {nav.secondary.label}
          </a>
          <Button href={nav.cta.href}>{nav.cta.label}</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-cream md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-ink-700 transition-colors hover:bg-cream hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <Button href={nav.secondary.href} variant="secondary" size="lg" onClick={() => setOpen(false)}>
                {nav.secondary.label}
              </Button>
              <Button href={nav.cta.href} size="lg" onClick={() => setOpen(false)}>
                {nav.cta.label}
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
