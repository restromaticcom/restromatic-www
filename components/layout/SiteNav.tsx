"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo, Button, Placeholder } from "@/components/ui/primitives";
import { nav } from "@/lib/content";
import { megaProduct, megaSolutions, megaFeatured } from "@/lib/pages";
import { cn } from "@/lib/utils";

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
  return <C className={className} />;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState<"product" | "solutions" | null>(null);
  const [mobile, setMobile] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-line/70 bg-white/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
      onMouseLeave={() => setOpen(null)}
    >
      <nav className="shell flex h-16 items-center justify-between gap-4">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          <TriggerItem label="Product" active={open === "product"} onEnter={() => setOpen("product")} />
          <TriggerItem label="Solutions" active={open === "solutions"} onEnter={() => setOpen("solutions")} />
          <NavLink href="/pricing" onEnter={() => setOpen(null)}>Pricing</NavLink>
          <NavLink href="/about" onEnter={() => setOpen(null)}>About</NavLink>
          <NavLink href="/contact" onEnter={() => setOpen(null)}>Contact</NavLink>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href={nav.secondary.href} variant="ghost" size="md">{nav.secondary.label}</Button>
          <Button href={nav.cta.href} variant="primary" size="md">{nav.cta.label}</Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="grid size-10 place-items-center rounded-xl text-ink lg:hidden"
          onClick={() => setMobile((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Desktop mega panels */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease }}
            className="absolute inset-x-0 top-16 hidden lg:block"
            onMouseEnter={() => setOpen(open)}
          >
            <div className="shell pb-6">
              <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-ink/5">
                {open === "product" ? <ProductMega /> : <SolutionsMega />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <div className="shell max-h-[80vh] space-y-1 overflow-y-auto py-4">
              <MobileGroup label="Product">
                {megaProduct.flatMap((g) => g.items).map((it) => (
                  <MobileLink key={it.href} {...it} />
                ))}
              </MobileGroup>
              <MobileGroup label="Solutions">
                {megaSolutions.map((it) => (
                  <MobileLink key={it.href} {...it} />
                ))}
              </MobileGroup>
              <Link href="/pricing" className="block rounded-xl px-3 py-3 font-semibold text-ink hover:bg-cream">Pricing</Link>
              <Link href="/about" className="block rounded-xl px-3 py-3 font-semibold text-ink hover:bg-cream">About</Link>
              <Link href="/contact" className="block rounded-xl px-3 py-3 font-semibold text-ink hover:bg-cream">Contact</Link>
              <div className="flex flex-col gap-2 pt-3">
                <Button href={nav.cta.href} variant="primary" size="lg">{nav.cta.label}</Button>
                <Button href={nav.secondary.href} variant="secondary" size="lg">{nav.secondary.label}</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function TriggerItem({ label, active, onEnter }: { label: string; active: boolean; onEnter: () => void }) {
  return (
    <button
      onMouseEnter={onEnter}
      onClick={onEnter}
      className={cn(
        "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
        active ? "text-brand" : "text-ink hover:text-brand",
      )}
    >
      {label}
      <ChevronDown className={cn("size-4 transition-transform", active && "rotate-180")} />
    </button>
  );
}

function NavLink({ href, children, onEnter }: { href: string; children: React.ReactNode; onEnter?: () => void }) {
  return (
    <Link
      href={href}
      onMouseEnter={onEnter}
      className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
    >
      {children}
    </Link>
  );
}

const megaChip =
  "grid shrink-0 place-items-center rounded-xl bg-brand-50 text-brand transition-all duration-200 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-coral group-hover:text-white group-hover:shadow-md group-hover:shadow-brand/30";

function MegaActionStrip() {
  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-line bg-cream/70 px-6 py-3.5 sm:flex-row">
      <p className="text-sm text-muted">
        Not sure where to start? <span className="font-semibold text-ink">We&apos;ll help you go live in a day.</span>
      </p>
      <div className="flex gap-2">
        <Button href="/contact" variant="secondary" size="md">Book a Demo</Button>
        <Button href="/join" variant="primary" size="md">Join Now</Button>
      </div>
    </div>
  );
}

function ProductMega() {
  return (
    <div>
      <div className="grid gap-0 lg:grid-cols-4">
        {megaProduct.map((group) => (
          <div key={group.heading} className="border-line p-5 lg:border-r">
            <p className="mb-2.5 px-2.5 text-[11px] font-bold uppercase tracking-wider text-muted">{group.heading}</p>
            <ul className="space-y-0.5">
              {group.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="group relative flex items-center gap-3 rounded-xl p-2.5 pr-8 transition-colors hover:bg-cream">
                    <span className={cn(megaChip, "size-9")}>
                      <Icon name={it.icon} className="size-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                        {it.title}
                        {it.tag && (
                          <span className="rounded-full bg-gradient-to-r from-brand to-coral px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">{it.tag}</span>
                        )}
                      </span>
                      <span className="block text-xs leading-snug text-muted">{it.desc}</span>
                    </span>
                    <ArrowRight className="absolute right-2.5 top-1/2 size-4 -translate-y-1/2 -translate-x-1 text-brand opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {/* Featured preview */}
        <div className="relative overflow-hidden bg-mesh p-5">
          <div className="blob" style={{ background: "var(--color-brand)", width: 160, height: 160, top: -30, right: -20, opacity: 0.18 }} />
          <div className="relative flex h-full flex-col rounded-2xl border border-line bg-white/70 p-4 backdrop-blur">
            <Placeholder label="Storefront preview" tone="brand" ratio="aspect-[16/10]" className="mb-3" />
            <p className="text-sm font-bold text-ink">{megaFeatured.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{megaFeatured.desc}</p>
            <Link href={megaFeatured.href} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all">
              {megaFeatured.cta} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
      <MegaActionStrip />
    </div>
  );
}

function SolutionsMega() {
  return (
    <div>
      <div className="grid gap-2 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {megaSolutions.map((it) => (
          <Link key={it.href} href={it.href} className="group flex items-start gap-3 rounded-2xl border border-transparent p-3.5 transition-all hover:border-line hover:bg-cream hover:shadow-sm hover:shadow-ink/5">
            <span className={cn(megaChip, "size-10")}>
              <Icon name={it.icon} className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">{it.title}</span>
              <span className="block text-xs text-muted">{it.desc}</span>
            </span>
          </Link>
        ))}
      </div>
      <MegaActionStrip />
    </div>
  );
}

function MobileGroup({ label, children }: { label: string; children: React.ReactNode }) {
  const [o, setO] = React.useState(false);
  return (
    <div className="border-b border-line">
      <button onClick={() => setO((v) => !v)} className="flex w-full items-center justify-between px-3 py-3 font-semibold text-ink">
        {label}
        <ChevronDown className={cn("size-4 transition-transform", o && "rotate-180")} />
      </button>
      <AnimatePresence>
        {o && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="space-y-0.5 pb-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileLink({ icon, title, desc, href }: { icon: string; title: string; desc: string; href: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-cream">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand">
        <Icon name={icon} className="size-4" />
      </span>
      <span>
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="block text-xs text-muted">{desc}</span>
      </span>
    </Link>
  );
}
