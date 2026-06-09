import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Monitor } from "lucide-react";
import { Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { platform } from "@/lib/content";

export function Platform() {
  return (
    <section className="bg-blush py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={platform.eyebrow}
          title={platform.title}
          subtitle={platform.subtitle}
          align="left"
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <ul className="flex flex-col gap-4">
            {platform.highlights.map((h) => {
              const Icon = (Icons[h.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
              return (
                <li
                  key={h.title}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                    <Icon className="size-5" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-bold text-ink">{h.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{h.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="lg:order-last">
            <Placeholder label="POS on tablet & desktop" tone="dark" ratio="aspect-[4/3]" />
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap items-center gap-3">
          {platform.channels.map((channel) => (
            <li
              key={channel}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink-700"
            >
              <Monitor className="size-4 text-brand" />
              {channel}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
