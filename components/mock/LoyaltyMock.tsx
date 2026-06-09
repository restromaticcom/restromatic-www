import { Gift, Star, Ticket, Copy } from "lucide-react";
import { BrowserFrame } from "./frames";

const promos = [
  { code: "WEEKEND20", desc: "20% off · min Rs 1,000", uses: "412 used" },
  { code: "FREEDEL", desc: "Free delivery · all zones", uses: "1.2k used" },
];

export function LoyaltyMock() {
  return (
    <BrowserFrame url="admin.restromatic.com/loyalty">
      <div className="bg-cream/40 p-4 text-left">
        {/* Points card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-coral p-3.5 text-white shadow-lg shadow-brand/20">
          <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-white/80">
                <Gift className="size-3" /> Savour Rewards
              </span>
              <Star className="size-4 fill-white/90 text-white/90" />
            </div>
            <p className="mt-2 text-2xl font-extrabold leading-none">2,480</p>
            <p className="text-[9px] text-white/80">points · Gold tier</p>
            <div className="mt-2.5">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/25">
                <span className="block h-full w-3/4 rounded-full bg-white" />
              </div>
              <p className="mt-1 text-[8px] text-white/80">520 pts to Platinum</p>
            </div>
          </div>
        </div>

        {/* Promo codes */}
        <p className="mt-3 mb-1.5 flex items-center gap-1 text-[10px] font-bold text-ink">
          <Ticket className="size-3.5 text-brand" /> Active promo codes
        </p>
        <div className="space-y-1.5">
          {promos.map((p) => (
            <div key={p.code} className="flex items-center gap-2 rounded-xl border border-dashed border-brand/40 bg-white p-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand">
                <Ticket className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-wide text-ink">{p.code}</p>
                <p className="truncate text-[8px] text-muted">{p.desc} · {p.uses}</p>
              </div>
              <Copy className="size-3 text-muted" />
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
