"use client";

import { Check } from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui/primitives";
import { contactForm } from "@/lib/content";

const fieldClass =
  "h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink placeholder:text-muted focus-visible:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";
const labelClass = "mb-1.5 block text-sm font-semibold text-ink";

export function Contact() {
  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: pitch + perks */}
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={contactForm.eyebrow}
              title={contactForm.title}
              subtitle={contactForm.subtitle}
              align="left"
            />
            <ul className="flex flex-col gap-4">
              {contactForm.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-base font-medium text-ink-700">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                    <Check className="size-4" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-muted">
              No pressure, no obligation. We&apos;ll walk you through Restromatic on a quick call and
              help you go live — whether you run one outlet or fifty.
            </p>
          </div>

          {/* Right: demo form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className={labelClass}>Your name</label>
                <input id="cf-name" name="name" type="text" placeholder="Ali Raza" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="cf-restaurant" className={labelClass}>Restaurant name</label>
                <input id="cf-restaurant" name="restaurant" type="text" placeholder="Savour Foods" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="cf-email" className={labelClass}>Email</label>
                <input id="cf-email" name="email" type="email" placeholder="you@restaurant.com" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="cf-phone" className={labelClass}>Phone</label>
                <input id="cf-phone" name="phone" type="tel" placeholder="03xx xxxxxxx" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="cf-type" className={labelClass}>Type of restaurant</label>
                <select id="cf-type" name="type" defaultValue="" className={fieldClass}>
                  <option value="" disabled>Select type</option>
                  {contactForm.typeOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cf-city" className={labelClass}>City</label>
                <input id="cf-city" name="city" type="text" placeholder="Lahore" className={fieldClass} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cf-outlets" className={labelClass}>Number of outlets</label>
                <select id="cf-outlets" name="outlets" defaultValue="" className={fieldClass}>
                  <option value="" disabled>Select outlets</option>
                  {contactForm.outletOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Book my demo
            </Button>
            <p className="text-center text-xs text-muted">
              This is a demo form — it doesn&apos;t submit anywhere yet.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
