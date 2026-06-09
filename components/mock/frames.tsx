import * as React from "react";
import { cn } from "@/lib/utils";

/** Realistic browser window chrome. */
export function BrowserFrame({
  url = "restromatic.com",
  children,
  className,
}: {
  url?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-ink/10", className)}>
      <div className="flex items-center gap-3 border-b border-line bg-cream/80 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-1.5 rounded-md bg-white/80 px-3 py-1 text-[11px] text-muted">
          <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          {url}
        </div>
      </div>
      <div className="bg-white">{children}</div>
    </div>
  );
}

/** Phone frame (for storefront / WhatsApp mockups). */
export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative mx-auto w-[260px] rounded-[2.75rem] border-[7px] border-ink bg-ink p-0 shadow-2xl shadow-ink/20", className)}>
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
      <div className="overflow-hidden rounded-[2.1rem] bg-white">{children}</div>
    </div>
  );
}

/** Tablet frame (for POS mockups). */
export function TabletFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-md rounded-[1.75rem] border-[10px] border-ink bg-ink shadow-2xl shadow-ink/20", className)}>
      <div className="overflow-hidden rounded-[1rem] bg-white">{children}</div>
    </div>
  );
}

/** Small sparkline used inside mockups. */
export function Sparkline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 56" preserveAspectRatio="none" className={cn("h-14 w-full", className)} aria-hidden>
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 44 L25 38 L50 42 L75 26 L100 30 L125 14 L150 20 L175 8 L200 12 L200 56 L0 56 Z" fill="url(#spark)" />
      <path d="M0 44 L25 38 L50 42 L75 26 L100 30 L125 14 L150 20 L175 8 L200 12" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
