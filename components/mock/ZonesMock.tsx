import { MapPin, Bike } from "lucide-react";
import { BrowserFrame } from "./frames";

export function ZonesMock() {
  return (
    <BrowserFrame url="admin.restromatic.com/delivery">
      <div className="relative text-left">
        {/* Map background */}
        <div
          className="relative h-56 overflow-hidden bg-[#eef2f5]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          {/* faux roads */}
          <div className="absolute left-0 top-1/3 h-2 w-full -rotate-3 bg-white/80" aria-hidden />
          <div className="absolute left-1/2 top-0 h-full w-2 rotate-6 bg-white/80" aria-hidden />
          <div className="absolute bottom-6 left-0 h-1.5 w-full rotate-2 bg-white/60" aria-hidden />

          {/* Zone blobs */}
          <div className="absolute left-6 top-6 size-28 rounded-[45%_55%_60%_40%] bg-brand/25 ring-1 ring-brand/40" aria-hidden />
          <div className="absolute right-8 top-10 size-24 rounded-[55%_45%_40%_60%] bg-emerald/25 ring-1 ring-emerald/40" aria-hidden />
          <div className="absolute bottom-4 left-1/3 size-24 rounded-[50%_50%_45%_55%] bg-amber/25 ring-1 ring-amber/40" aria-hidden />

          {/* Zone labels */}
          <span className="absolute left-12 top-16 rounded bg-white px-1.5 py-0.5 text-[8px] font-bold text-brand shadow-sm">Gulberg</span>
          <span className="absolute right-12 top-20 rounded bg-white px-1.5 py-0.5 text-[8px] font-bold text-emerald shadow-sm">DHA</span>
          <span className="absolute bottom-12 left-2/5 rounded bg-white px-1.5 py-0.5 text-[8px] font-bold text-amber shadow-sm">Model Town</span>

          {/* Branch pin */}
          <span className="absolute left-[42%] top-[44%] grid -translate-x-1/2 -translate-y-full place-items-center" aria-hidden>
            <span className="grid size-7 place-items-center rounded-full bg-ink text-white shadow-lg ring-2 ring-white">
              <MapPin className="size-3.5" />
            </span>
          </span>
        </div>

        {/* Bottom chip */}
        <div className="flex items-center justify-between border-t border-line bg-white px-3 py-2">
          <span className="flex items-center gap-1.5 rounded-full border border-line bg-cream/60 px-2 py-1 text-[9px] font-semibold text-ink">
            <Bike className="size-3 text-brand" /> Zone: Gulberg · Rs 0 · 35 min
          </span>
          <span className="flex gap-1.5 text-[8px] font-medium text-muted">
            <span className="flex items-center gap-0.5"><span className="size-2 rounded-full bg-brand/60" /> Free</span>
            <span className="flex items-center gap-0.5"><span className="size-2 rounded-full bg-emerald/60" /> Rs 99</span>
            <span className="flex items-center gap-0.5"><span className="size-2 rounded-full bg-amber/60" /> Rs 149</span>
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}
