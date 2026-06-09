import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { usps } from "@/lib/content";
import { cn } from "@/lib/utils";

export function UspShowcase() {
  return (
    <section id="why" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={usps.eyebrow} title={usps.title} subtitle={usps.subtitle} />
        </Reveal>

        <div className="mt-20 flex flex-col gap-20 sm:gap-28">
          {usps.items.map((item, i) => {
            const C = (Icons[item.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            const flip = i % 2 === 1;
            return (
              <Reveal key={item.title}>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  {/* Text */}
                  <div className={cn(flip && "lg:order-2")}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
                      <C className="size-4" />
                      {item.tag}
                    </span>
                    <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">
                      {item.desc}
                    </p>
                    <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {item.points.map((p) => (
                        <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-ink-700">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                            <Check className="size-3.5" strokeWidth={2.5} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Art */}
                  <div className={cn("relative", flip && "lg:order-1")}>
                    <div
                      className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand/15 blur-3xl"
                      aria-hidden
                    />
                    <div className="glass rounded-3xl p-3 shadow-xl shadow-ink/5">
                      <Placeholder label={item.art} tone="brand" ratio="aspect-[4/3]" className="rounded-2xl" />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
