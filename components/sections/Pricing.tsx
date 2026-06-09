import { Check } from "lucide-react";
import { Badge, Button, Container, SectionHeading } from "@/components/ui/primitives";
import { pricing, ADMIN_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="bg-blush py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} subtitle={pricing.subtitle} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.tiers.map((tier) => {
            const isCustom = tier.price.toLowerCase() === "custom";
            const href = tier.name === "Enterprise" ? "#contact" : ADMIN_URL;
            return (
              <article
                key={tier.name}
                className={cn(
                  "flex flex-col gap-6 rounded-2xl border bg-white p-6 transition",
                  tier.featured
                    ? "border-brand ring-2 ring-brand/30 shadow-md lg:-translate-y-2"
                    : "border-line hover:-translate-y-0.5 hover:shadow-md",
                )}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-ink">{tier.name}</h3>
                    {tier.featured && <Badge>Most popular</Badge>}
                  </div>
                  <div className="flex items-baseline gap-1">
                    {!isCustom && <span className="text-lg font-semibold text-ink-700">Rs </span>}
                    <span className="text-4xl font-extrabold tracking-tight text-ink">{tier.price}</span>
                    {!isCustom && <span className="text-sm font-medium text-muted">/mo</span>}
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{tier.tagline}</p>
                </div>

                <Button
                  href={href}
                  variant={tier.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  {tier.cta}
                </Button>

                <ul className="flex flex-col gap-3 border-t border-line pt-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-700">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted">{pricing.note}</p>
      </Container>
    </section>
  );
}
