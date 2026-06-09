import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { restaurantTypes } from "@/lib/content";

export function RestaurantTypes() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={restaurantTypes.eyebrow}
          title={restaurantTypes.title}
          subtitle={restaurantTypes.subtitle}
        />

        <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {restaurantTypes.types.map((type) => {
            const Icon = (Icons[type.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            return (
              <li
                key={type.name}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-line bg-white p-6 text-center transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Icon className="size-5" />
                </div>
                <span className="text-sm font-semibold text-ink">{type.name}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
