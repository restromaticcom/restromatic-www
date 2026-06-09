import { Check } from "lucide-react";
import { Badge, Button, Container, Placeholder } from "@/components/ui/primitives";
import { hero } from "@/lib/content";

function renderTitle() {
  const { title, highlight } = hero;
  const idx = title.indexOf(highlight);
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <span className="text-brand">{highlight}</span>
      {title.slice(idx + highlight.length)}
    </>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-radial-brand pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" aria-hidden />
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] opacity-40" aria-hidden />

      <Container className="flex flex-col items-center pt-16 pb-20 text-center sm:pt-24 sm:pb-28">
        <Badge>{hero.badge}</Badge>

        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          {renderTitle()}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {hero.subtitle}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={hero.primaryCta.href} size="lg">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
            {hero.secondaryCta.label}
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {hero.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2 text-sm font-medium text-ink-700">
              <Check className="size-4 text-brand" strokeWidth={3} />
              {bullet}
            </li>
          ))}
        </ul>

        <div className="relative mt-14 w-full max-w-5xl">
          <div className="bg-radial-brand pointer-events-none absolute -inset-8 -z-10 opacity-70" aria-hidden />
          <div className="rounded-2xl border border-line bg-white p-2 shadow-sm sm:p-3">
            <Placeholder
              label="Product dashboard — admin + storefront"
              ratio="aspect-[16/9]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
