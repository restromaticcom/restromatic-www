import type { Metadata } from "next";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button, Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem, CountUp } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { aboutPage } from "@/lib/pages";
import { ADMIN_URL, DEMO_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Building the OS for Pakistan's restaurants",
  description: aboutPage.subtitle,
};

function icon(name: string): LucideIcon {
  return (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
}

/** Split a stat value like "14-day" or "0%" into a leading number + the rest. */
function parseStat(value: string) {
  const match = value.match(/^([\d,]+)(.*)$/);
  if (!match) return { numeric: null as number | null, prefix: "", suffix: value };
  const numeric = Number(match[1].replace(/,/g, ""));
  return { numeric, prefix: "", suffix: match[2] };
}

export default function AboutPage() {
  return (
    <>
      <SubHero
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        highlight="operating system"
        subtitle={aboutPage.subtitle}
        ctaPrimary={{ label: "Start free trial", href: ADMIN_URL }}
        ctaSecondary={{ label: "See a live store", href: DEMO_URL }}
        art="The Restromatic team"
        icon="Heart"
      />

      {/* Mission */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-brand">
                Our mission
              </span>
              <p className="mt-5 text-2xl font-semibold leading-relaxed text-ink sm:text-[1.7rem] sm:leading-[1.5]">
                {aboutPage.mission}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we believe"
              title="The principles we build on"
              subtitle="Every decision we make traces back to these four ideas."
            />
          </Reveal>
          <Stagger className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
            {aboutPage.values.map((v) => {
              const C = icon(v.icon);
              return (
                <StaggerItem key={v.title}>
                  <div className="group flex h-full gap-5 rounded-3xl border border-line bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <C className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink">{v.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Stats band */}
      <section className="bg-blush py-20 sm:py-28">
        <Container>
          <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {aboutPage.stats.map((s) => {
              const { numeric, suffix } = parseStat(s.value);
              return (
                <StaggerItem key={s.label} className="text-center">
                  <div className="gradient-text text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {numeric !== null ? (
                      <CountUp value={numeric} suffix={suffix} />
                    ) : (
                      s.value
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink-700">{s.label}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Story / team */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  align="left"
                  eyebrow="Our story"
                  title="From one frustrated kitchen to a platform for thousands"
                  subtitle="We're a team of builders and restaurant people obsessed with making world-class technology that any owner can run — no agency, no engineers, no commissions."
                />
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={ADMIN_URL} size="lg">
                    Start free trial
                  </Button>
                  <Button href="/contact" variant="secondary" size="lg">
                    Talk to us
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <Placeholder label="The team at work" ratio="aspect-[4/3]" tone="brand" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
