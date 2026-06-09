import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Button, Container } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { megaSolutions } from "@/lib/pages";
import { ADMIN_URL, DEMO_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions — Built for your kind of restaurant",
  description:
    "From a single dhaba to a multi-city chain — fast food, desi, cafes, fine dining, cloud kitchens and chains all run on Restromatic. Find the fit for your restaurant.",
};

function icon(name: string): LucideIcon {
  return (Icons[name as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
}

export default function SolutionsOverviewPage() {
  return (
    <>
      <SubHero
        eyebrow="Solutions"
        title="Built for your kind of restaurant."
        highlight="your kind of restaurant."
        subtitle="Restromatic flexes to how you actually run — fast food, fine dine, cafe, cloud kitchen and multi-branch chains. One platform, tuned to your floor."
        bullets={["Tailored workflows", "Same one platform", "Go live in a day"]}
        ctaPrimary={{ label: "Start free trial", href: ADMIN_URL }}
        ctaSecondary={{ label: "See a live store", href: DEMO_URL }}
        art="Restaurant types overview"
        icon="UtensilsCrossed"
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {megaSolutions.map((item) => {
              const C = icon(item.icon);
              return (
                <StaggerItem key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-3xl border border-line bg-cream p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-xl hover:shadow-ink/5"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <C className="size-6" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 flex-1 text-base leading-relaxed text-muted">{item.desc}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Explore solution
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="bg-mesh relative overflow-hidden rounded-[2rem] border border-line px-6 py-16 text-center shadow-xl shadow-ink/5 sm:px-12 sm:py-20">
              <div
                className="blob"
                style={{ background: "var(--color-amber)", width: 320, height: 320, top: -120, right: -60, left: "auto" }}
                aria-hidden
              />
              <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Not sure which fits? Let&apos;s figure it out together
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-700">
                  Book a free demo and we&apos;ll tailor Restromatic to exactly how you run.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact" size="lg">
                    Book a demo
                  </Button>
                  <Button href={ADMIN_URL} variant="secondary" size="lg">
                    Start free trial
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
