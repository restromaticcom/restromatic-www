import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { features } from "@/lib/content";
import { cn } from "@/lib/utils";

// Bento layout map — a couple of larger cells (with mini-visuals) for rhythm.
const SPANS = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2", // 0 — large feature w/ visual
  "lg:col-span-2", // 1 — wide
  "", // 2
  "", // 3
  "lg:row-span-2", // 4 — tall w/ visual
  "", // 5
  "lg:col-span-2", // 6 — wide
  "", // 7
];

const WITH_VISUAL = new Set([0, 4]);

export function FeatureBento() {
  return (
    <section id="features" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={features.eyebrow}
            title={features.title}
            subtitle={features.subtitle}
          />
        </Reveal>

        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[minmax(0,1fr)] lg:grid-cols-4">
          {features.items.map((item, i) => {
            const C = (Icons[item.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            const big = WITH_VISUAL.has(i);
            return (
              <StaggerItem key={item.title} className={cn(SPANS[i])}>
                <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <C className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                  {big && (
                    <Placeholder
                      label={`${item.title} preview`}
                      ratio="aspect-[16/9]"
                      tone="brand"
                      className="mt-5"
                    />
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
