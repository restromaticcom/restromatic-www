import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Button, Container, Placeholder, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { megaProduct } from "@/lib/pages";
import type { SolutionPage } from "@/lib/pages";
import { ADMIN_URL, DEMO_URL } from "@/lib/content";

function icon(name: string): LucideIcon {
  return (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
}

export function SolutionTemplate({ page }: { page: SolutionPage }) {
  const platform = megaProduct.flatMap((g) => g.items).slice(0, 6);

  return (
    <>
      <SubHero
        eyebrow={page.eyebrow}
        title={page.title}
        highlight={page.highlight}
        subtitle={page.subtitle}
        ctaPrimary={{ label: "Start free trial", href: ADMIN_URL }}
        ctaSecondary={{ label: "See a live store", href: DEMO_URL }}
        art={page.heroArt}
        icon={page.icon}
      />

      {/* Highlights as large cards */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why it fits"
              title={
                <>
                  Made for <span className="gradient-text">{page.eyebrow}</span>
                </>
              }
              subtitle="The parts of Restromatic that matter most for how you run."
            />
          </Reveal>

          <Stagger className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {page.highlights.map((h) => {
              const C = icon(h.icon);
              return (
                <StaggerItem key={h.title}>
                  <div className="group flex h-full flex-col rounded-3xl border border-line bg-cream p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-xl hover:shadow-ink/5">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <C className="size-6" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-ink">{h.title}</h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-muted">{h.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Ties into the whole platform */}
      <section className="bg-blush py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  align="left"
                  eyebrow="One platform"
                  title="Everything connected, out of the box"
                  subtitle="Your solution isn't one feature — it's the whole operating system working together, from the counter to the kitchen to the customer."
                />
                <div className="mt-8">
                  <Button href={DEMO_URL} variant="secondary" size="lg">
                    Explore a live store
                  </Button>
                </div>
              </div>
            </Reveal>

            <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {platform.map((item) => {
                const C = icon(item.icon);
                return (
                  <StaggerItem key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <C className="size-5" />
                      </span>
                      <span>
                        <span className="block font-bold text-ink">{item.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">{item.desc}</span>
                      </span>
                    </Link>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="bg-mesh relative overflow-hidden rounded-[2rem] border border-line px-6 py-16 text-center shadow-xl shadow-ink/5 sm:px-12 sm:py-20">
              <div
                className="blob"
                style={{ background: "var(--color-coral)", width: 320, height: 320, bottom: -120, right: -60, left: "auto", top: "auto" }}
                aria-hidden
              />
              <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                <Placeholder
                  label={`${page.eyebrow} — quick tour`}
                  ratio="aspect-[16/7]"
                  tone="brand"
                  className="w-full"
                />
                <h2 className="mt-10 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  See it built for your kind of restaurant
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-700">
                  Start free for 14 days — commission-free, no card required.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={ADMIN_URL} size="lg">
                    Start free trial
                  </Button>
                  <Button href="/contact" variant="secondary" size="lg">
                    Book a demo
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
