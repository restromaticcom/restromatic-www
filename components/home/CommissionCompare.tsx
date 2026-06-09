import { Check, X, TrendingUp } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { commission as c } from "@/lib/content";

function TitleNode() {
  const [before, after] = c.title.split(c.highlight);
  return (
    <>
      {before}
      <span className="gradient-text">{c.highlight}</span>
      {after}
    </>
  );
}

export function CommissionCompare() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={c.eyebrow} title={<TitleNode />} subtitle={c.subtitle} />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          {/* Aggregator */}
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-white p-7">
              <p className="text-sm font-bold uppercase tracking-wide text-muted">{c.aggregator.label}</p>
              <ul className="mt-5 space-y-3.5">
                {c.aggregator.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-ink-700">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-zinc-100 text-zinc-400">
                      <X className="size-3.5" />
                    </span>
                    <span className="text-sm">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Restromatic */}
          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-3xl border-2 border-brand/30 bg-white p-7 shadow-xl shadow-brand/10">
              <div className="blob" style={{ background: "var(--color-brand)", width: 180, height: 180, top: -50, right: -40, opacity: 0.12 }} />
              <div className="relative">
                <p className="text-sm font-bold uppercase tracking-wide text-brand">{c.restromatic.label}</p>
                <ul className="mt-5 space-y-3.5">
                  {c.restromatic.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                        <Check className="size-3.5" />
                      </span>
                      <span className="text-sm font-medium">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Callout */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-6 flex max-w-4xl flex-col items-center gap-4 rounded-3xl bg-gradient-to-br from-brand to-coral p-7 text-center text-white sm:flex-row sm:text-left">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15">
              <TrendingUp className="size-6" />
            </span>
            <p className="text-lg leading-snug">
              <span className="text-2xl font-extrabold">{c.callout.stat}</span>{" "}
              <span className="text-white/90">{c.callout.text}</span>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
