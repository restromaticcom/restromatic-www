import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { usps } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Usps() {
  return (
    <section id="why" className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={usps.eyebrow} title={usps.title} subtitle={usps.subtitle} />

        <div className="mt-16 flex flex-col gap-16 sm:gap-24">
          {usps.items.map((item, i) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            const flip = i % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                {/* Text side */}
                <div className={cn("flex flex-col gap-5", flip && "lg:order-last")}>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand">
                    <Icon className="size-4" />
                    {item.tag}
                  </span>
                  <h3 className="text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">{item.desc}</p>
                  <ul className="mt-1 grid gap-3 sm:grid-cols-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-ink-700">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                          <Check className="size-3.5" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Art side */}
                <div>
                  <Placeholder label={item.art} tone="brand" ratio="aspect-[4/3]" />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
