import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "@/components/ui/primitives";
import { footer } from "@/lib/content";

function Social({ name }: { name: string }) {
  const C = (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
  return (
    <a
      href="#"
      aria-label={name}
      className="grid size-10 place-items-center rounded-xl border border-line bg-white text-muted transition-colors hover:border-brand/40 hover:bg-brand-50 hover:text-brand"
    >
      <C className="size-[18px]" />
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">{footer.blurb}</p>
            <p className="mt-4 text-sm font-semibold text-brand">Your Restaurant, Automatic.</p>
            <div className="mt-5 flex gap-2">
              {footer.socials.map((s) => (
                <Social key={s} name={s} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-bold text-ink">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-sm text-muted transition-colors hover:text-brand">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Restromatic. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footer.legal.map((l) => (
              <Link key={l} href="#" className="transition-colors hover:text-ink">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
