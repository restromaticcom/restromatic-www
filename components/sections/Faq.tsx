import { Plus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { faq } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />

        <div className="mx-auto mt-14 flex max-w-3xl flex-col gap-4">
          {faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-line bg-white p-6 transition hover:border-brand/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand transition-transform duration-200 group-open:rotate-45">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
