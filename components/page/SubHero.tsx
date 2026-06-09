import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { Badge, Button, Container, Placeholder } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

type CtaProp = { label: string; href: string };

/** Wrap the highlight substring of a title in a gradient-text span. */
function withHighlight(title: string, highlight?: string) {
  if (!highlight) return title;
  const idx = title.indexOf(highlight);
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <span className="gradient-text">{highlight}</span>
      {title.slice(idx + highlight.length)}
    </>
  );
}

/**
 * Reusable, premium page hero: full-bleed bg-mesh + blobs + grid, split layout
 * with copy on the left and an animated art card on the right.
 */
export function SubHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  bullets,
  ctaPrimary,
  ctaSecondary,
  art,
  icon,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  bullets?: string[];
  ctaPrimary?: CtaProp;
  ctaSecondary?: CtaProp;
  art?: string;
  icon?: string;
}) {
  const C: LucideIcon = icon
    ? ((Icons[icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle)
    : Icons.Circle;

  return (
    <section className="bg-mesh relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div
        className="blob"
        style={{ background: "var(--color-brand)", width: 420, height: 420, top: -120, left: -80 }}
        aria-hidden
      />
      <div
        className="blob"
        style={{ background: "var(--color-amber)", width: 340, height: 340, top: -40, right: -60, left: "auto", animationDelay: "-5s" }}
        aria-hidden
      />
      <div className="bg-grid absolute inset-0" aria-hidden />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <Reveal>
            <div className="flex flex-col items-start">
              <Badge>
                {icon ? <C className="size-3.5" /> : null}
                {eyebrow}
              </Badge>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                {withHighlight(title, highlight)}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700">
                {subtitle}
              </p>

              {(ctaPrimary || ctaSecondary) && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {ctaPrimary && (
                    <Button href={ctaPrimary.href} size="lg">
                      {ctaPrimary.label}
                    </Button>
                  )}
                  {ctaSecondary && (
                    <Button href={ctaSecondary.href} variant="secondary" size="lg">
                      {ctaSecondary.label}
                    </Button>
                  )}
                </div>
              )}

              {bullets && bullets.length > 0 && (
                <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-center gap-1.5 text-sm font-medium text-ink-700">
                      <span className="grid size-5 place-items-center rounded-full bg-emerald/10 text-emerald">
                        <Check className="size-3.5" strokeWidth={2.5} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          {/* Art */}
          {art && (
            <Reveal delay={0.12}>
              <div className="relative">
                <div
                  className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand/20 blur-3xl"
                  aria-hidden
                />
                <div className="glass rounded-3xl p-3 shadow-xl shadow-ink/10">
                  <Placeholder label={art} ratio="aspect-[16/11]" className="rounded-2xl" />
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
