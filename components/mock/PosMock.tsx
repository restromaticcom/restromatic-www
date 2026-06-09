import { Search, Trash2, CreditCard } from "lucide-react";
import { TabletFrame } from "./frames";

const tabs = ["Burgers", "Pizza", "Deals", "Sides", "Drinks"];
const grid = [
  { name: "Zinger", price: "690", accent: "from-brand-50 to-blush" },
  { name: "Beef Burger", price: "750", accent: "from-amber/10 to-cream" },
  { name: "Crispy Wrap", price: "520", accent: "from-emerald/10 to-cream" },
  { name: "Loaded Fries", price: "340", accent: "from-coral/10 to-blush" },
  { name: "Cheese Pizza", price: "990", accent: "from-brand-50 to-cream" },
  { name: "Mint Marg.", price: "220", accent: "from-emerald/10 to-blush" },
];
const cart = [
  { name: "Zinger", qty: 2, total: "1,380" },
  { name: "Loaded Fries", qty: 1, total: "340" },
  { name: "Mint Margarita", qty: 2, total: "440" },
];

export function PosMock() {
  return (
    <TabletFrame>
      <div className="grid grid-cols-[1fr_140px] text-left">
        {/* Items */}
        <div className="min-w-0 bg-cream/40 p-3">
          <div className="mb-2 flex items-center gap-1.5 rounded-lg border border-line bg-white px-2 py-1.5 text-[10px] text-muted">
            <Search className="size-3" /> Search items…
          </div>
          <div className="mb-2 flex gap-1.5 overflow-hidden">
            {tabs.map((t, i) => (
              <span
                key={t}
                className={`whitespace-nowrap rounded-md px-2 py-1 text-[9px] font-semibold ${
                  i === 0 ? "bg-ink text-white" : "border border-line bg-white text-ink-700"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {grid.map((g) => (
              <div
                key={g.name}
                className={`flex aspect-square flex-col justify-between rounded-xl border border-line bg-gradient-to-br ${g.accent} p-1.5`}
              >
                <div className="size-6 rounded-md bg-white/60" />
                <div>
                  <p className="truncate text-[9px] font-semibold leading-tight text-ink">{g.name}</p>
                  <p className="text-[9px] font-bold text-ink-700">Rs {g.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart */}
        <aside className="flex flex-col bg-white p-2.5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[10px] font-bold text-ink">Order #1042</p>
            <Trash2 className="size-3 text-muted" />
          </div>
          <div className="flex-1 space-y-1.5">
            {cart.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-[9px]">
                <span className="flex items-center gap-1 text-ink-700">
                  <span className="grid size-4 place-items-center rounded bg-brand-50 text-[8px] font-bold text-brand">
                    {c.qty}
                  </span>
                  <span className="truncate">{c.name}</span>
                </span>
                <span className="font-semibold text-ink">{c.total}</span>
              </div>
            ))}
          </div>
          <div className="my-2 border-t border-line" />
          <div className="space-y-0.5 text-[9px] text-muted">
            <div className="flex justify-between"><span>Subtotal</span><span>2,160</span></div>
            <div className="flex justify-between"><span>Tax 5%</span><span>108</span></div>
          </div>
          <div className="mt-1 flex justify-between text-[11px] font-bold text-ink">
            <span>Total</span><span>Rs 2,268</span>
          </div>
          <button className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-gradient-to-br from-brand to-coral py-2 text-[10px] font-bold text-white shadow-sm">
            <CreditCard className="size-3" /> Charge Rs 2,268
          </button>
        </aside>
      </div>
    </TabletFrame>
  );
}
