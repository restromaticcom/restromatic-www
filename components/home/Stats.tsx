import { Container } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-label="Key metrics">
      <Container>
        <Reveal>
          <div className="glass overflow-hidden rounded-3xl border border-line shadow-xl shadow-ink/5">
            <Stagger className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
              {stats.map((s, i) => (
                <StaggerItem
                  key={s.label}
                  className={[
                    "flex flex-col items-center gap-2 px-6 py-10 text-center",
                    i < 2 ? "border-b border-line lg:border-b-0" : "",
                    i % 2 === 0 ? "border-r border-line lg:border-r-0" : "",
                  ].join(" ")}
                >
                  <span className="gradient-text text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {s.value}
                  </span>
                  <span className="text-sm font-medium text-muted">{s.label}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
