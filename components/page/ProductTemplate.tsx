import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Badge, Button, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { megaProduct } from "@/lib/pages";
import type { ProductPage } from "@/lib/pages";
import { DEMO_URL } from "@/lib/content";

function icon(name: string): LucideIcon {
  return (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
}

export function ProductTemplate({ page }: { page: ProductPage }) {
  // Flatten the mega menu, drop the current page, keep 3 to explore next.
  const explore = megaProduct
    .flatMap((g) => g.items)
    .filter((i) => i.href !== `/product/${page.slug}`)
    .slice(0, 3);

  return (
    <>
      <SubHero
        eyebrow={page.eyebrow}
        title={page.title}
        highlight={page.highlight}
        subtitle={page.subtitle}
        bullets={page.bullets}
        ctaPrimary={page.cta}
        ctaSecondary={{ label: "See a live store", href: DEMO_URL }}
        art={page.heroArt}
        icon={page.icon}
      />

      {/* Feature bento */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Everything included"
              title={
                <>
                  What you get with <span className="gradient-text">{page.eyebrow}</span>
                </>
              }
              subtitle="Built into the platform — no add-ons, no extra tools, no surprises."
            />
          </Reveal>

          <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.features.map((f) => {
              const C = icon(f.icon);
              return (
                <StaggerItem key={f.title}>
                  <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <C className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{f.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Closing CTA band */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="bg-mesh relative overflow-hidden rounded-[2rem] border border-line px-6 py-16 text-center shadow-xl shadow-ink/5 sm:px-12 sm:py-20">
              <div
                className="blob"
                style={{ background: "var(--color-brand)", width: 320, height: 320, top: -120, left: -60 }}
                aria-hidden
              />
              <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to put {page.eyebrow.toLowerCase()} to work?
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-700">
                  Start your 14-day free trial — no card, no commission, no risk.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={page.cta.href} size="lg">
                    {page.cta.label}
                  </Button>
                  <Button href={DEMO_URL} variant="secondary" size="lg">
                    See a live store
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Explore more */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        <div className="bg-grid absolute inset-x-0 top-0 h-48 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              eyebrow="Explore more"
              title="One platform, every tool"
              subtitle="Restromatic connects every part of your restaurant. Here's what else is inside."
            />
          </Reveal>

          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {explore.map((item) => {
              const C = icon(item.icon);
              return (
                <StaggerItem key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-ink/5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <C className="size-5" />
                      </span>
                      {item.tag && <Badge>{item.tag}</Badge>}
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Learn more
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
