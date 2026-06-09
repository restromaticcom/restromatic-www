import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, Logo } from "@/components/ui/primitives";
import { footer } from "@/lib/content";

function FooterLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      className="text-sm text-white/60 transition hover:text-white"
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Logo dark />
            <p className="max-w-sm text-sm leading-relaxed text-white/60">{footer.blurb}</p>
            <p className="mt-2 text-sm font-semibold text-white/80">Apka Restro, Automatic</p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-bold text-white">{col.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/50">© 2026 Restromatic. All rights reserved.</p>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footer.legal.map((item) => (
              <li key={item}>
                <Link href="#" className="text-sm text-white/50 transition hover:text-white">
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-3">
            {footer.socials.map((social) => {
              const Icon = (Icons[social as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
              return (
                <li key={social}>
                  <Link
                    href="#"
                    aria-label={social}
                    className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="size-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
