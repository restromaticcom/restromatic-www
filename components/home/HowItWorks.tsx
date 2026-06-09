import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { workflow } from "@/lib/content";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div
        className="blob"
        style={{ background: "var(--color-brand)", width: 360, height: 360, top: -100, right: -80, left: "auto", opacity: 0.1 }}
        aria-hidden
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow={workflow.eyebrow}
            title={workflow.title}
            subtitle={workflow.subtitle}
          />
        </Reveal>

        <Stagger className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* connecting line accent on desktop */}
          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 border-t border-dashed border-line lg:block"
            aria-hidden
          />
          {workflow.steps.map((step, i) => {
            const C = (Icons[step.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            return (
              <StaggerItem key={step.title}>
                <div className="glass group relative h-full rounded-2xl border border-line p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <C className="size-5" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-line">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
