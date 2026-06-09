import { Clock, Flame } from "lucide-react";
import { BrowserFrame } from "./frames";

const tickets = [
  {
    id: "SF-1042",
    status: "New",
    time: "0:48",
    bar: "border-t-sky-400",
    chip: "bg-sky-100 text-sky-700",
    items: ["2× Zinger Stacker", "1× Loaded Fries", "2× Mint Margarita"],
  },
  {
    id: "SF-1041",
    status: "Preparing",
    time: "4:12",
    bar: "border-t-amber-400",
    chip: "bg-amber-100 text-amber-700",
    items: ["1× Beef Burger", "1× Cheese Pizza", "1× Cola"],
  },
  {
    id: "SF-1040",
    status: "Ready",
    time: "8:30",
    bar: "border-t-emerald-400",
    chip: "bg-emerald-100 text-emerald-700",
    items: ["3× Crispy Wrap", "2× Fries"],
  },
];

export function KdsMock() {
  return (
    <BrowserFrame url="kds.restromatic.com">
      <div className="bg-ink p-3 text-left">
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1 text-[11px] font-bold text-white">
            <Flame className="size-3.5 text-coral" /> Kitchen Display
          </p>
          <span className="text-[9px] text-white/50">Gulberg · 3 active</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {tickets.map((t) => (
            <div key={t.id} className={`rounded-lg border-t-4 bg-white p-2 ${t.bar}`}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-ink">{t.id}</span>
                <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-bold ${t.chip}`}>{t.status}</span>
              </div>
              <ul className="space-y-0.5">
                {t.items.map((it) => (
                  <li key={it} className="text-[8px] leading-tight text-ink-700">{it}</li>
                ))}
              </ul>
              <div className="mt-1.5 flex items-center gap-1 border-t border-line pt-1 text-[8px] font-semibold text-muted">
                <Clock className="size-2.5" /> {t.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
