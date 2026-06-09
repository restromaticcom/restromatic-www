import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { SubHero } from "@/components/page/SubHero";
import { ContactForm } from "./ContactForm";
import { contactForm, DEMO_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Let's get you set up",
  description:
    "Book a free Restromatic demo and consultation. Tell us about your restaurant and we'll show you exactly how it fits — and help you go live.",
};

export default function ContactPage() {
  return (
    <>
      <SubHero
        eyebrow={contactForm.eyebrow}
        title="Let's get you set up."
        highlight="set up."
        subtitle={contactForm.subtitle}
        icon="MessageCircle"
      />

      <section className="bg-white pb-24 sm:pb-32">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left — perks + reassurance */}
            <Reveal>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  What you get on the call
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-700">
                  A personalised walkthrough of Restromatic, mapped to how your restaurant
                  actually runs. No pressure, no jargon — just a clear picture of how you go
                  live and start saving on commissions.
                </p>

                <ul className="mt-8 flex flex-col gap-4">
                  {contactForm.perks.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-base font-medium text-ink">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                        <Check className="size-4" strokeWidth={2.5} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 rounded-2xl border border-line bg-cream p-6">
                  <p className="text-sm font-semibold text-ink">Prefer to explore first?</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Browse a real Restromatic-powered ordering site — menu, cart and checkout.
                  </p>
                  <Link
                    href={DEMO_URL}
                    target="_blank"
                    rel="noopener"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
                  >
                    See a live store
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Right — form */}
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
