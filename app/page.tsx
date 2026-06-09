import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Workflow } from "@/components/sections/Workflow";
import { Features } from "@/components/sections/Features";
import { Usps } from "@/components/sections/Usps";
import { Platform } from "@/components/sections/Platform";
import { RestaurantTypes } from "@/components/sections/RestaurantTypes";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Workflow />
        <Features />
        <Usps />
        <Platform />
        <RestaurantTypes />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
