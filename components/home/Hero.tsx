"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Badge, Button, Container, Placeholder } from "@/components/ui/primitives";
import { hero } from "@/lib/content";

/** Wrap the highlight substring of the title in a gradient-text span. */
function HeroTitle() {
  const idx = hero.title.indexOf(hero.highlight);
  if (idx === -1) return <>{hero.title}</>;
  const before = hero.title.slice(0, idx);
  const after = hero.title.slice(idx + hero.highlight.length);
  return (
    <>
      {before}
      <span className="gradient-text">{hero.highlight}</span>
      {after}
    </>
  );
}

export function Hero() {
  return (
    <section className="bg-mesh relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* animated blobs */}
      <div
        className="blob"
        style={{ background: "var(--color-brand)", width: 420, height: 420, top: -120, left: -80 }}
        aria-hidden
      />
      <div
        className="blob"
        style={{ background: "var(--color-amber)", width: 360, height: 360, top: -60, right: -60, left: "auto", animationDelay: "-4s" }}
        aria-hidden
      />
      <div
        className="blob"
        style={{ background: "var(--color-coral)", width: 380, height: 380, bottom: -160, left: "40%", top: "auto", animationDelay: "-8s" }}
        aria-hidden
      />
      {/* grid accent */}
      <div className="bg-grid absolute inset-0" aria-hidden />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge>{hero.badge}</Badge>
          </motion.div>

          <motion.h1
            className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            <HeroTitle />
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-700 sm:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          >
            <Button href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.ul
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          >
            {hero.bullets.map((b) => (
              <li key={b} className="flex items-center gap-1.5 text-sm font-medium text-ink-700">
                <span className="grid size-5 place-items-center rounded-full bg-emerald/10 text-emerald">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                {b}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Floating product visual */}
        <motion.div
          className="relative mx-auto mt-16 max-w-5xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          {/* brand glow */}
          <div
            className="absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[2.5rem] bg-brand/20 blur-3xl"
            aria-hidden
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass rounded-3xl p-3 shadow-xl shadow-ink/10"
          >
            <Placeholder
              label="Product dashboard — admin + storefront"
              ratio="aspect-[16/9]"
              className="rounded-2xl"
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
