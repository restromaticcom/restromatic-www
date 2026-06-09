import type { Metadata } from "next";
import { Check, BadgePercent, ShieldCheck, Headset, RefreshCcw } from "lucide-react";
import { Badge, Button, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { pricing, faq, ADMIN_URL, DEMO_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing — Simple, honest, commission-free",
  description:
    "Plans that scale with you and never take a cut of your sales. Every Restromatic plan is commission-free with a 14-day free trial — no card required.",
};

function priceDisplay(price: string) {
  const numeric = /^[\d,]+$/.test(price);
  if (!numeric) return { main: price, suffix: "" };
  return { main: `Rs ${price}`, suffix: "/mo" };
}

const reassurances = [
  { icon: BadgePercent, title: "0% commission", desc: "A flat monthly fee — we never take a cut of your sales." },
  { icon: ShieldCheck, title: "14-day free trial", desc: "Full features, no credit card. Decide once you've seen it work." },
  { icon: RefreshCcw, title: "Cancel anytime", desc: "No lock-in contracts. Stay because it works, not because you're stuck." },
  { icon: Headset, title: "Free setup & support", desc: "We help you import your menu and go live — at no extra cost." },
];

export default function PricingPage() {
  return (
    <>
      <SubHero
        eyebrow={pricing.eyebrow}
        title="Simple, honest pricing."
        highlight="honest pricing."
        subtitle={pricing.subtitle}
        bullets={["No commission, ever", "14-day free trial", "No card required"]}
        icon="Tag"
      />

      {/* Tiers */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <Stagger className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            {pricing.tiers.map((tier) => {
              const { main, suffix } = priceDisplay(tier.price);
              const isEnterprise = tier.price === "Custom";
              const href = isEnterprise ? "/contact" : ADMIN_URL;
              return (
                <StaggerItem key={tier.name}>
                  <div
                    className={cn(
                      "relative flex h-full flex-col rounded-3xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5",
                      tier.featured
                        ? "border-brand ring-2 ring-brand/30 lg:-translate-y-3 lg:shadow-xl lg:shadow-brand/10"
                        : "border-line",
                    )}
                  >
                    {tier.featured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge>Most popular</Badge>
                      </div>
                    )}
                    <h3 className="text-lg font-bold text-ink">{tier.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{tier.tagline}</p>

                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                        {main}
                      </span>
                      {suffix && <span className="text-sm font-medium text-muted">{suffix}</span>}
                    </div>

                    <Button
                      href={href}
                      variant={tier.featured ? "primary" : "secondary"}
                      className="mt-6 w-full"
                    >
                      {tier.cta}
                    </Button>

                    <ul className="mt-7 flex flex-1 flex-col gap-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-ink-700">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                            <Check className="size-3.5" strokeWidth={2.5} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          <p className="mt-10 text-center text-sm text-muted">{pricing.note}</p>
        </Container>
      </section>

      {/* Reassurance row */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="No surprises"
              title="What every plan includes"
              subtitle="The fundamentals are never an upsell. They're just how Restromatic works."
            />
          </Reveal>
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reassurances.map((r) => (
              <StaggerItem key={r.title}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand">
                    <r.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-ink">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
          </Reveal>
          <div className="mx-auto mt-14 max-w-3xl">
            <Stagger className="flex flex-col gap-3">
              {faq.items.map((item) => (
                <StaggerItem key={item.q}>
                  <details className="group rounded-2xl border border-line bg-white px-6 py-5 shadow-sm transition-colors open:border-brand/30 open:bg-cream/50">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform group-open:rotate-45">
                        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
                  </details>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* CTA */}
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
                  Start free. Pay only when you&apos;re ready.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-700">
                  14 days, full features, no credit card. Take real orders and decide.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={ADMIN_URL} size="lg">
                    Start your free trial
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
    </>
  );
}
