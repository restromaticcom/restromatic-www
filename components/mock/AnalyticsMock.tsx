import { BarChart3, TrendingUp, Users, Receipt } from "lucide-react";
import { BrowserFrame, Sparkline } from "./frames";

const bars = [42, 58, 50, 71, 64, 88, 96];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const tiles = [
  { icon: TrendingUp, label: "Revenue", value: "Rs 1.84M", up: "+12%" },
  { icon: Receipt, label: "Orders", value: "1,204", up: "+8%" },
  { icon: Users, label: "Repeat rate", value: "41%", up: "+4%" },
];

export function AnalyticsMock() {
  return (
    <BrowserFrame url="admin.restromatic.com/reports">
      <div className="bg-cream/40 p-4 text-left">
        <div className="mb-3 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
            <BarChart3 className="size-3.5 text-brand" /> Reports
          </p>
          <span className="rounded-full border border-line bg-white px-2 py-0.5 text-[8px] font-semibold text-ink-700">
            Last 7 days
          </span>
        </div>

        {/* Bar chart */}
        <div className="rounded-xl border border-line bg-white p-3">
          <p className="mb-2 text-[10px] font-bold text-ink">Sales by day</p>
          <div className="flex h-20 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span
                  className={`w-full rounded-t ${i === bars.length - 1 ? "bg-gradient-to-t from-brand to-coral" : "bg-brand/30"}`}
                  style={{ height: `${h}%` }}
                />
                <span className="text-[7px] text-muted">{days[i]}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 border-t border-line pt-1">
            <Sparkline className="h-9" />
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-2 grid grid-cols-3 gap-2">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-xl border border-line bg-white p-2.5">
              <span className="grid size-5 place-items-center rounded-md bg-brand-50 text-brand">
                <t.icon className="size-3" />
              </span>
              <p className="mt-1.5 text-[8px] text-muted">{t.label}</p>
              <p className="text-[11px] font-bold text-ink">{t.value}</p>
              <p className="text-[8px] font-semibold text-emerald">{t.up}</p>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
