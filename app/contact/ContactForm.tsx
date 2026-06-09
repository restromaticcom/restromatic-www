"use client";

import { Button } from "@/components/ui/primitives";
import { contactForm } from "@/lib/content";

const fieldClass =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export function ContactForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="glass rounded-3xl border border-line p-6 shadow-xl shadow-ink/5 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
          <input id="name" name="name" type="text" required placeholder="Ali Raza" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="restaurant" className={labelClass}>
            Restaurant name
          </label>
          <input id="restaurant" name="restaurant" type="text" required placeholder="Savour Foods" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="you@restaurant.com" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" required placeholder="03XX XXXXXXX" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="type" className={labelClass}>
            Restaurant type
          </label>
          <select id="type" name="type" defaultValue="" required className={fieldClass}>
            <option value="" disabled>
              Select a type
            </option>
            {contactForm.typeOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="city" className={labelClass}>
            City
          </label>
          <input id="city" name="city" type="text" required placeholder="Lahore" className={fieldClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="outlets" className={labelClass}>
            Number of outlets
          </label>
          <select id="outlets" name="outlets" defaultValue="" required className={fieldClass}>
            <option value="" disabled>
              Select outlets
            </option>
            {contactForm.outletOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full">
        Book my demo
      </Button>
      <p className="mt-3 text-center text-xs text-muted">
        Demo form — submissions aren&apos;t sent yet. We&apos;ll wire this up to our team shortly.
      </p>
    </form>
  );
}
