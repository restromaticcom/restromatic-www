import { Check } from "lucide-react";
import { Button, Container } from "@/components/ui/primitives";
import { cta } from "@/lib/content";

export function CtaBand() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="bg-grid absolute inset-0 opacity-10" aria-hidden />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
              {cta.badge}
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl md:text-[2.75rem]">
              {cta.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {cta.subtitle}
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button href={cta.primary.href} variant="primary" size="lg">
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="secondary" size="lg">
                {cta.secondary.label}
              </Button>
            </div>

            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {cta.reassurances.map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-sm text-white/70">
                  <Check className="size-4 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
