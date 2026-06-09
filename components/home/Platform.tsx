import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { platform } from "@/lib/content";

export function Platform() {
  return (
    <section className="bg-blush py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={platform.eyebrow}
            title={platform.title}
            subtitle={platform.subtitle}
          />
        </Reveal>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-2">
          {/* Left: highlight cards */}
          <Stagger className="flex flex-col gap-5">
            {platform.highlights.map((h) => {
              const C = (Icons[h.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
              return (
                <StaggerItem key={h.title}>
                  <div className="glass flex items-start gap-4 rounded-2xl border border-line p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                      <C className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink">{h.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Right: dark POS visual */}
          <Reveal delay={0.1}>
            <div className="relative h-full">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-ink/10 blur-3xl" aria-hidden />
              <Placeholder
                label="Restromatic POS — counter view"
                tone="dark"
                ratio="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full"
              />
            </div>
          </Reveal>
        </div>

        {/* Channels as glass pill chips */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {platform.channels.map((c) => (
              <span
                key={c}
                className="glass rounded-full border border-line px-5 py-2 text-sm font-semibold text-ink shadow-sm"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
