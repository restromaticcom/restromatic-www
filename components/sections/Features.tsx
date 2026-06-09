import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { features } from "@/lib/content";
import { cn } from "@/lib/utils";

// Make the first two cards span wider on large screens for bento rhythm.
const wide = new Set([0, 1]);

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={features.eyebrow}
          title={features.title}
          subtitle={features.subtitle}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item, i) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            return (
              <article
                key={item.title}
                className={cn(
                  "group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md",
                  wide.has(i) && "lg:col-span-3 lg:flex-row lg:items-start lg:gap-5",
                )}
              >
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Icon className="size-5" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
