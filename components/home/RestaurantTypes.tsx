import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { restaurantTypes } from "@/lib/content";

export function RestaurantTypes() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={restaurantTypes.eyebrow}
            title={restaurantTypes.title}
            subtitle={restaurantTypes.subtitle}
          />
        </Reveal>

        <Stagger className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {restaurantTypes.types.map((t) => {
            const C = (Icons[t.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            return (
              <StaggerItem key={t.name}>
                <div className="group flex flex-col items-center gap-4 rounded-2xl border border-line bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <C className="size-6" />
                  </span>
                  <span className="text-sm font-semibold text-ink">{t.name}</span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
