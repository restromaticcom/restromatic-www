import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Stats } from "@/components/home/Stats";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeatureBento } from "@/components/home/FeatureBento";
import { UspShowcase } from "@/components/home/UspShowcase";
import { Platform } from "@/components/home/Platform";
import { RestaurantTypes } from "@/components/home/RestaurantTypes";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <HowItWorks />
      <FeatureBento />
      <UspShowcase />
      <Platform />
      <RestaurantTypes />
      <Testimonials />
      <CtaBand />
    </>
  );
}
