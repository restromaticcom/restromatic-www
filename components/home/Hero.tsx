"use client";

import { motion } from "framer-motion";
import { Check, Bell, MessageCircle, TrendingUp, Star } from "lucide-react";
import { Container, Badge, Button } from "@/components/ui/primitives";
import { DashboardMock } from "@/components/mock/DashboardMock";
import { hero } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

function Title() {
  const [before, after] = hero.title.split(hero.highlight);
  return (
    <>
      {before}
      <span className="gradient-text">{hero.highlight}</span>
      {after}
    </>
  );
}

const floatT = (delay: number) => ({
  initial: { opacity: 0, y: 16, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.6, ease, delay },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-mesh pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="blob" style={{ background: "var(--color-brand)", width: 460, height: 460, top: -160, left: -100, opacity: 0.16 }} />
      <div className="blob" style={{ background: "var(--color-amber)", width: 380, height: 380, top: -120, right: -80, opacity: 0.14, animationDelay: "3s" }} />
      <div className="blob" style={{ background: "var(--color-coral)", width: 320, height: 320, top: 200, left: "40%", opacity: 0.1, animationDelay: "6s" }} />
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...floatT(0)}>
            <Badge>
              <Star className="size-3.5 fill-brand" /> {hero.badge}
            </Badge>
          </motion.div>
          <motion.h1 {...floatT(0.07)} className="mt-6 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <Title />
          </motion.h1>
          <motion.p {...floatT(0.14)} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {hero.subtitle}
          </motion.p>
          <motion.div {...floatT(0.2)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} variant="primary" size="lg">{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">{hero.secondaryCta.label}</Button>
          </motion.div>
          <motion.div {...floatT(0.26)} className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
            {hero.bullets.map((b) => (
              <span key={b} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-emerald" /> {b}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Product mockup + floating chips */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute inset-x-10 -top-6 -bottom-6 rounded-[2.5rem] bg-brand/10 blur-3xl" aria-hidden />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="relative"
          >
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <DashboardMock />
            </motion.div>
          </motion.div>

          {/* Chip: new order */}
          <motion.div {...floatT(0.7)} className="absolute -left-4 top-10 hidden md:block">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl shadow-ink/10">
              <span className="grid size-8 place-items-center rounded-xl bg-emerald/10 text-emerald"><Bell className="size-4" /></span>
              <span className="text-left">
                <span className="block text-xs font-bold text-ink">New order · SF-1042</span>
                <span className="block text-[11px] text-muted">Rs 1,605 · Gulberg</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Chip: revenue */}
          <motion.div {...floatT(0.85)} className="absolute -right-4 top-1/3 hidden md:block">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl shadow-ink/10">
              <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-brand to-coral text-white"><TrendingUp className="size-4" /></span>
              <span className="text-left">
                <span className="block text-xs font-bold text-ink">Rs 248,900 today</span>
                <span className="block text-[11px] text-emerald-600">+12.4% vs yesterday</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Chip: whatsapp */}
          <motion.div {...floatT(1)} className="absolute -bottom-5 left-12 hidden lg:block">
            <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }} className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl shadow-ink/10">
              <span className="grid size-8 place-items-center rounded-xl bg-[#25D366]/15 text-[#1da851]"><MessageCircle className="size-4" /></span>
              <span className="text-left">
                <span className="block text-xs font-bold text-ink">Order on WhatsApp</span>
                <span className="block text-[11px] text-muted">&ldquo;1x Zinger, 2x Coke&rdquo;</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
