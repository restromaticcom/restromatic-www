import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { pakistan as pk } from "@/lib/content";

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
  return <C className={className} />;
}

function TitleNode() {
  const [before, after] = pk.title.split(pk.highlight);
  return (
    <>
      {before}
      <span className="gradient-text">{pk.highlight}</span>
      {after}
    </>
  );
}

export function BuiltForPakistan() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="blob" style={{ background: "var(--color-amber)", width: 320, height: 320, top: -100, left: "60%", opacity: 0.1 }} />
      <Container className="relative">
        <Reveal>
          <SectionHeading eyebrow={pk.eyebrow} title={<TitleNode />} subtitle={pk.subtitle} />
        </Reveal>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pk.items.map((it) => (
            <StaggerItem key={it.title}>
              <div className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand transition-all group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-coral group-hover:text-white">
                  <Icon name={it.icon} className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{it.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Payment chips */}
        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center gap-4">
            <p className="text-sm font-medium text-muted">Accept the payments your customers use</p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {pk.payments.map((p) => (
                <span key={p} className="glass rounded-xl px-4 py-2 text-sm font-bold text-ink">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
