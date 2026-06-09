import type { Metadata } from "next";
import { Check, Sparkles } from "lucide-react";
import { Container, Badge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { JoinForm } from "@/components/page/JoinForm";

export const metadata: Metadata = {
  title: "Join Now — Start your free trial",
  description:
    "Create your Restromatic account in minutes. Set up your menu, branches and branded ordering site, and start taking commission-free orders today. 14-day free trial, no card required.",
};

const included = [
  "Your own commission-free ordering website",
  "Lightning-fast POS with offline mode",
  "Kitchen display, inventory & recipes",
  "Delivery zones, loyalty & WhatsApp ordering",
  "FBR-ready invoicing built in",
  "Free setup & menu import — live in a day",
];

const reassurances = ["14-day free trial", "No credit card required", "Cancel anytime", "24/7 support"];

export default function JoinPage() {
  return (
    <section className="relative overflow-hidden bg-mesh pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="blob" style={{ background: "var(--color-brand)", width: 360, height: 360, top: -120, left: -80, opacity: 0.16 }} />
      <div className="blob" style={{ background: "var(--color-amber)", width: 320, height: 320, top: -80, right: -60, opacity: 0.14 }} />
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Reveal>
            <Badge>
              <Sparkles className="size-3.5" /> Start free — 14 days
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Join Restromatic and put your restaurant on{" "}
              <span className="gradient-text">autopilot.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Create your account in minutes. Set up your menu, branches and branded ordering site — and start taking commission-free orders today.
            </p>
          </Reveal>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Left — what you get */}
          <Reveal className="lg:pt-2">
            <h2 className="text-xl font-bold">Everything, from day one</h2>
            <ul className="mt-5 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm text-ink-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {reassurances.map((r) => (
                <span key={r} className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-700">
                  <Check className="size-3.5 text-emerald" /> {r}
                </span>
              ))}
            </div>

            <p className="mt-8 text-sm text-muted">
              Trusted by restaurants across Pakistan — from single dhabas to multi-branch chains.
            </p>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <JoinForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
