import { GripVertical, Eye, Plus, Star } from "lucide-react";
import { BrowserFrame } from "./frames";

const sections = [
  { name: "Hero banner", on: true },
  { name: "Featured menu", on: true },
  { name: "Deals & offers", on: true },
  { name: "Reviews", on: false },
  { name: "Footer", on: true },
];

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`flex h-3 w-5 items-center rounded-full px-0.5 ${on ? "justify-end bg-brand" : "justify-start bg-line"}`}>
      <span className="size-2 rounded-full bg-white shadow-sm" />
    </span>
  );
}

export function BuilderMock() {
  return (
    <BrowserFrame url="restromatic.com/builder">
      <div className="grid grid-cols-[128px_1fr] text-left">
        {/* Sections panel */}
        <aside className="border-r border-line bg-cream/50 p-2.5">
          <p className="mb-2 text-[10px] font-bold text-ink">Sections</p>
          <div className="space-y-1">
            {sections.map((s) => (
              <div key={s.name} className="flex items-center gap-1 rounded-lg border border-line bg-white px-1.5 py-1.5">
                <GripVertical className="size-2.5 text-muted" />
                <span className="flex-1 truncate text-[9px] font-medium text-ink-700">{s.name}</span>
                <Toggle on={s.on} />
              </div>
            ))}
          </div>
          <button className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-brand/40 py-1.5 text-[9px] font-semibold text-brand">
            <Plus className="size-2.5" /> Add section
          </button>
        </aside>

        {/* Live preview */}
        <div className="bg-white p-2.5">
          <div className="mb-1.5 flex items-center gap-1 text-[9px] font-semibold text-muted">
            <Eye className="size-3 text-brand" /> Live preview
          </div>
          <div className="overflow-hidden rounded-xl border border-line">
            {/* mini hero */}
            <div className="relative h-12 bg-gradient-to-br from-brand to-coral">
              <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
              <div className="absolute bottom-1.5 left-2">
                <p className="text-[9px] font-black text-white">Savour Foods</p>
                <span className="mt-0.5 inline-block rounded bg-white px-1 py-0.5 text-[7px] font-bold text-brand">
                  Order now
                </span>
              </div>
            </div>
            {/* mini menu */}
            <div className="grid grid-cols-3 gap-1 p-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md border border-line p-1">
                  <div className="mb-0.5 h-5 rounded bg-gradient-to-br from-blush to-cream" />
                  <p className="text-[6px] font-semibold text-ink">Item {i + 1}</p>
                  <p className="text-[6px] text-muted">Rs {[690, 340, 220][i]}</p>
                </div>
              ))}
            </div>
            {/* mini deals strip */}
            <div className="flex items-center gap-1 border-t border-line bg-blush px-2 py-1">
              <Star className="size-2.5 fill-amber text-amber" />
              <p className="text-[7px] font-semibold text-ink">2 for Rs 999 · This weekend</p>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
