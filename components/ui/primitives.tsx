import Link from "next/link";
import * as React from "react";
import { ReceiptText } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Container ───────────────────────────────────────────────────────── */
export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("shell", className)} {...props} />;
}

/* ── Button ──────────────────────────────────────────────────────────── */
type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-50";
const buttonSizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base" };
const buttonVariants = {
  primary: "bg-brand text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/30",
  secondary: "border border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-50",
  ghost: "text-ink hover:bg-cream",
  dark: "bg-ink text-white hover:bg-ink-700",
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const cls = cn(buttonBase, buttonSizes[size], buttonVariants[variant], className);
  if (href) {
    const external = href.startsWith("http");
    return (
      <Link href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

/* ── Badge / eyebrow ─────────────────────────────────────────────────── */
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ── Section heading ─────────────────────────────────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.1] sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("max-w-2xl text-base leading-relaxed text-muted sm:text-lg", align === "center" && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Logo ────────────────────────────────────────────────────────────── */
export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2", className)} aria-label="Restromatic home">
      <span className="grid size-9 place-items-center rounded-xl bg-brand text-white shadow-sm shadow-brand/30">
        <ReceiptText className="size-5" />
      </span>
      <span className={cn("text-lg font-extrabold tracking-tight", dark ? "text-white" : "text-ink")}>
        Restromatic
      </span>
    </Link>
  );
}

/* ── Placeholder image (swap with real assets later) ─────────────────── */
export function Placeholder({
  label,
  className,
  ratio = "aspect-[16/10]",
  tone = "light",
}: {
  label: string;
  className?: string;
  ratio?: string;
  tone?: "light" | "dark" | "brand";
}) {
  const tones = {
    light: "bg-cream border-line text-muted",
    dark: "bg-ink/90 border-white/10 text-white/60",
    brand: "bg-brand-50 border-brand-100 text-brand/70",
  };
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-2xl border",
        ratio,
        tones[tone],
        className,
      )}
      data-placeholder
    >
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative flex flex-col items-center gap-1 px-4 text-center">
        <svg className="size-7 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <span className="text-xs font-medium">{label}</span>
      </div>
    </div>
  );
}
