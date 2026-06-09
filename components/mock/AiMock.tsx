import { Sparkles, TrendingUp, Lightbulb, ArrowUpRight } from "lucide-react";
import { BrowserFrame, Sparkline } from "./frames";

const stats = [
  { label: "Forecast next 7d", value: "Rs 1.84M", up: "+9.2%" },
  { label: "Best seller", value: "Zinger Combo", up: "320 sold" },
];

export function AiMock() {
  return (
    <BrowserFrame url="admin.restromatic.com/ai">
      <div className="bg-cream/40 p-4 text-left">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-brand to-coral text-white">
            <Sparkles className="size-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-bold text-ink">AI Insights</p>
            <p className="text-[9px] text-muted">Updated 2 min ago</p>
          </div>
        </div>

        {/* Forecast chart */}
        <div className="rounded-xl border border-line bg-white p-3">
          <div className="mb-1 flex items-center justify-between">
            <p className="text-[10px] font-bold text-ink">Revenue forecast</p>
            <span className="flex items-center gap-0.5 text-[9px] font-semibold text-emerald">
              <TrendingUp className="size-3" /> +9.2%
            </span>
          </div>
          <Sparkline />
        </div>

        {/* Suggest card */}
        <div className="mt-2 flex items-start gap-2 rounded-xl border border-brand-100 bg-brand-50 p-2.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-white text-brand">
            <Lightbulb className="size-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-ink">AI suggests an upsell</p>
            <p className="text-[9px] leading-snug text-ink-700">
              Bundle <span className="font-semibold">Loaded Fries</span> with Zinger orders — +Rs 84k/mo projected.
            </p>
            <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold text-brand">
              Apply <ArrowUpRight className="size-2.5" />
            </span>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-2 grid grid-cols-2 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-line bg-white p-2.5">
              <p className="text-[9px] text-muted">{s.label}</p>
              <p className="text-xs font-bold text-ink">{s.value}</p>
              <p className="text-[9px] font-semibold text-emerald">{s.up}</p>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
