import { Quote } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { testimonials } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            title={testimonials.title}
            subtitle={testimonials.subtitle}
          />
        </Reveal>

        <Stagger className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {testimonials.items.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="glass flex h-full flex-col rounded-3xl border border-line p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <Quote className="size-8 text-brand/30" aria-hidden />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-line pt-6">
                  <span
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-coral text-sm font-bold text-white"
                    aria-hidden
                  >
                    {initials(t.name)}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-ink">{t.name}</div>
                    <div className="text-sm text-muted">
                      {t.role} · {t.type}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
