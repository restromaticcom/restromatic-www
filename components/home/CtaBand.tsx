import { Check } from "lucide-react";
import { Badge, Button, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { cta } from "@/lib/content";

/** Highlight the word "autopilot" (or last word) with gradient-text. */
function CtaTitle() {
  const word = "autopilot";
  const idx = cta.title.toLowerCase().indexOf(word);
  if (idx === -1) return <>{cta.title}</>;
  const before = cta.title.slice(0, idx);
  const match = cta.title.slice(idx, idx + word.length);
  const after = cta.title.slice(idx + word.length);
  return (
    <>
      {before}
      <span className="gradient-text">{match}</span>
      {after}
    </>
  );
}

export function CtaBand() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="bg-mesh relative overflow-hidden rounded-[2rem] border border-line px-6 py-20 text-center shadow-xl shadow-ink/5 sm:px-12 sm:py-24">
            {/* blobs */}
            <div
              className="blob"
              style={{ background: "var(--color-brand)", width: 360, height: 360, top: -120, left: -60 }}
              aria-hidden
            />
            <div
              className="blob"
              style={{ background: "var(--color-amber)", width: 320, height: 320, bottom: -140, right: -60, left: "auto", top: "auto", animationDelay: "-6s" }}
              aria-hidden
            />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <Badge>{cta.badge}</Badge>
              <h2 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                <CtaTitle />
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-700">{cta.subtitle}</p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                <Button href={cta.primary.href} size="lg">
                  {cta.primary.label}
                </Button>
                <Button href={cta.secondary.href} variant="secondary" size="lg">
                  {cta.secondary.label}
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {cta.reassurances.map((r) => (
                  <li key={r} className="flex items-center gap-1.5 text-sm font-medium text-ink-700">
                    <span className="grid size-5 place-items-center rounded-full bg-emerald/10 text-emerald">
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
