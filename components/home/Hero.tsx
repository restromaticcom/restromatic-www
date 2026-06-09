"use client";

import { motion } from "framer-motion";
import { Check, Bell, MessageCircle, TrendingUp, Star } from "lucide-react";
import { Container, Badge, Button, Placeholder } from "@/components/ui/primitives";
import { BrowserFrame } from "@/components/mock/frames";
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
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
});

const avatars = ["from-brand to-coral", "from-amber to-coral", "from-violet to-rose", "from-emerald to-amber", "from-rose to-brand"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-mesh pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="blob" style={{ background: "var(--color-brand)", width: 500, height: 500, top: -180, left: -120, opacity: 0.16 }} />
      <div className="blob" style={{ background: "var(--color-amber)", width: 420, height: 420, top: -140, right: -100, opacity: 0.14, animationDelay: "3s" }} />
      <div className="blob" style={{ background: "var(--color-coral)", width: 340, height: 340, top: 220, left: "42%", opacity: 0.1, animationDelay: "6s" }} />
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...floatT(0)}>
            <Badge>
              <Star className="size-3.5 fill-brand" /> {hero.badge}
            </Badge>
          </motion.div>
          <motion.h1 {...floatT(0.07)} className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]">
            <Title />
          </motion.h1>
          <motion.p {...floatT(0.14)} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {hero.subtitle}
          </motion.p>
          <motion.div {...floatT(0.2)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} variant="primary" size="lg">{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">{hero.secondaryCta.label}</Button>
          </motion.div>

          {/* Social proof */}
          <motion.div {...floatT(0.28)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <div className="flex -space-x-2.5">
              {avatars.map((g, i) => (
                <span key={i} className={`grid size-9 place-items-center rounded-full border-2 border-white bg-gradient-to-br ${g} text-xs font-bold text-white shadow-sm`}>
                  {String.fromCharCode(65 + i)}
                </span>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-amber text-amber" />
                ))}
              </div>
              <p className="text-sm text-muted">Loved by restaurants across Pakistan</p>
            </div>
          </motion.div>
        </div>

        {/* Product screenshot (framed) + floating chips */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute inset-x-10 -top-6 -bottom-6 rounded-[2.5rem] bg-brand/10 blur-3xl" aria-hidden />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="relative"
          >
            <BrowserFrame url="admin.restromatic.com">
              <Placeholder label="Your dashboard — drop screenshot here" ratio="aspect-[16/9]" className="rounded-none border-0" />
            </BrowserFrame>
          </motion.div>

          {/* Floating accent chips */}
          <motion.div {...floatT(0.7)} className="absolute -left-4 top-12 hidden md:block">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl shadow-ink/10">
              <span className="grid size-8 place-items-center rounded-xl bg-emerald/10 text-emerald"><Bell className="size-4" /></span>
              <span className="text-left">
                <span className="block text-xs font-bold text-ink">New order · SF-1042</span>
                <span className="block text-[11px] text-muted">Rs 1,605 · Gulberg</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div {...floatT(0.85)} className="absolute -right-4 top-1/3 hidden md:block">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl shadow-ink/10">
              <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-brand to-coral text-white"><TrendingUp className="size-4" /></span>
              <span className="text-left">
                <span className="block text-xs font-bold text-ink">Rs 248,900 today</span>
                <span className="block text-[11px] text-emerald-600">+12.4% vs yesterday</span>
              </span>
            </motion.div>
          </motion.div>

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
