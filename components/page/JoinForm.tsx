"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { ADMIN_URL } from "@/lib/content";

const plans = ["Starter — Rs 4,999", "Growth — Rs 9,999", "Pro — Rs 19,999", "Enterprise — Custom"];
const cities = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Other"];

const field =
  "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

export function JoinForm() {
  const [done, setDone] = React.useState(false);

  if (done) {
    return (
      <div className="glass rounded-3xl p-8 text-center shadow-xl shadow-ink/5">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-coral text-white shadow-lg shadow-brand/30">
          <Check className="size-7" />
        </div>
        <h3 className="mt-5 text-2xl font-bold">You&apos;re in!</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          We&apos;ve received your details and sent setup instructions to your email. Our team will help you go live within a day.
        </p>
        <Button href={ADMIN_URL} variant="primary" size="lg" className="mt-6">
          Go to your dashboard
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="glass rounded-3xl p-6 shadow-xl shadow-ink/5 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Restaurant name">
          <input required className={field} placeholder="e.g. Savour Foods" />
        </Field>
        <Field label="Your name">
          <input required className={field} placeholder="Full name" />
        </Field>
        <Field label="Email">
          <input required type="email" className={field} placeholder="you@restaurant.pk" />
        </Field>
        <Field label="Phone">
          <input required type="tel" className={field} placeholder="03xx-xxxxxxx" />
        </Field>
        <Field label="City">
          <select required className={field} defaultValue="">
            <option value="" disabled>Select city</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Plan">
          <select required className={field} defaultValue="Growth — Rs 9,999">
            {plans.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </Field>
      </div>

      <Button type="submit" variant="primary" size="lg" className="mt-6 w-full">
        Create my account — start free
      </Button>
      <p className="mt-3 text-center text-xs text-muted">
        No credit card required · 14-day free trial · Cancel anytime
      </p>
      <p className="mt-4 text-center text-sm text-muted">
        Already have an account?{" "}
        <a href={ADMIN_URL} className="font-semibold text-brand hover:underline">Sign in</a>
      </p>
    </form>
  );
}
