import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Badge, Button, Container } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { megaProduct } from "@/lib/pages";
import { ADMIN_URL, DEMO_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Product — One platform, every tool",
  description:
    "Online ordering, POS, kitchen display, inventory, delivery, loyalty, AI insights and FBR compliance — every tool to run your restaurant, in one Restromatic platform.",
};

function icon(name: string): LucideIcon {
  return (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
}

export default function ProductOverviewPage() {
  return (
    <>
      <SubHero
        eyebrow="The Platform"
        title="One platform. Every tool you need."
        highlight="Every tool you need."
        subtitle="Stop juggling five disconnected systems. Restromatic brings ordering, POS, kitchen, inventory, delivery, marketing and analytics into one dashboard you actually own."
        bullets={["No commission, ever", "One login", "Go live in a day"]}
        ctaPrimary={{ label: "Start free trial", href: ADMIN_URL }}
        ctaSecondary={{ label: "See a live store", href: DEMO_URL }}
        art="Restromatic platform overview"
        icon="LayoutGrid"
      />

      {megaProduct.map((group, gi) => (
        <section
          key={group.heading}
          className={gi % 2 === 0 ? "bg-white py-20 sm:py-28" : "bg-cream py-20 sm:py-28"}
        >
          <Container>
            <Reveal>
              <div className="flex items-end justify-between gap-6">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {group.heading}
                </h2>
                <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden />
              </div>
            </Reveal>

            <Stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {group.items.map((item) => {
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
      ))}

      {/* CTA */}
      <section className="bg-white py-24 sm:py-32">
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
                  Everything your restaurant needs, in one place
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-700">
                  Start your 14-day free trial — no card, no commission, no risk.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={ADMIN_URL} size="lg">
                    Start free trial
                  </Button>
                  <Button href="/pricing" variant="secondary" size="lg">
                    View pricing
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
