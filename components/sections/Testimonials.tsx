import { Quote } from "lucide-react";
import { Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          subtitle={testimonials.subtitle}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {testimonials.items.map((t) => (
            <li
              key={t.name}
              className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md sm:p-8"
            >
              <Quote className="size-8 shrink-0 text-brand" aria-hidden />
              <blockquote className="text-base leading-relaxed text-ink-700">
                {t.quote}
              </blockquote>
              <footer className="mt-auto flex items-center gap-3 border-t border-line pt-5">
                <Placeholder
                  label="logo"
                  ratio="aspect-square"
                  className="size-10 shrink-0 rounded-full"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-ink">{t.name}</span>
                  <span className="text-xs text-muted">
                    {t.role} · {t.type}
                  </span>
                </div>
              </footer>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
