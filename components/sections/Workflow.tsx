import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { workflow } from "@/lib/content";

export function Workflow() {
  return (
    <section id="how-it-works" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={workflow.eyebrow}
          title={workflow.title}
          subtitle={workflow.subtitle}
        />

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workflow.steps.map((step, i) => {
            const Icon = (Icons[step.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
            return (
              <li
                key={step.title}
                className="group relative flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-sm font-bold tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{step.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
