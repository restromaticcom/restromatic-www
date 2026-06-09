import { Container } from "@/components/ui/primitives";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <dl className="grid grid-cols-2 divide-line overflow-hidden rounded-2xl border border-line bg-cream sm:grid-cols-4 sm:divide-x">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-4 py-7 text-center">
              <dd className="text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
                {stat.value}
              </dd>
              <dt className="text-sm font-medium text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
