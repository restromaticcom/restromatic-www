import { Package, AlertTriangle } from "lucide-react";
import { BrowserFrame } from "./frames";

const rows = [
  { name: "Chicken fillet", stock: 78, unit: "kg", status: "In stock", tone: "emerald" },
  { name: "Burger buns", stock: 64, unit: "pcs", status: "In stock", tone: "emerald" },
  { name: "Mozzarella", stock: 18, unit: "kg", status: "Low stock", tone: "amber", low: true },
  { name: "Cooking oil", stock: 52, unit: "L", status: "In stock", tone: "emerald" },
  { name: "Tomato sauce", stock: 9, unit: "L", status: "Reorder", tone: "coral", low: true },
];

const barTone: Record<string, string> = {
  emerald: "bg-emerald",
  amber: "bg-amber",
  coral: "bg-coral",
};
const chipTone: Record<string, string> = {
  emerald: "bg-emerald/10 text-emerald",
  amber: "bg-amber/10 text-amber",
  coral: "bg-coral/10 text-coral",
};

export function InventoryMock() {
  return (
    <BrowserFrame url="admin.restromatic.com/inventory">
      <div className="bg-cream/40 p-4 text-left">
        <div className="mb-3 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
            <Package className="size-3.5 text-brand" /> Ingredients
          </p>
          <span className="flex items-center gap-1 rounded-full bg-amber/10 px-2 py-0.5 text-[8px] font-bold text-amber">
            <AlertTriangle className="size-2.5" /> 2 low
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-line bg-white">
          <div className="grid grid-cols-[1.4fr_1.6fr_0.8fr] gap-2 border-b border-line bg-cream/60 px-3 py-1.5 text-[8px] font-bold uppercase tracking-wide text-muted">
            <span>Item</span><span>Stock</span><span>Status</span>
          </div>
          {rows.map((r) => (
            <div
              key={r.name}
              className={`grid grid-cols-[1.4fr_1.6fr_0.8fr] items-center gap-2 border-b border-line px-3 py-2 last:border-0 ${
                r.low ? "bg-amber/5" : ""
              }`}
            >
              <span className="text-[10px] font-semibold text-ink">{r.name}</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                  <span className={`block h-full rounded-full ${barTone[r.tone]}`} style={{ width: `${r.stock}%` }} />
                </span>
                <span className="w-9 text-right text-[8px] tabular-nums text-muted">{r.stock} {r.unit}</span>
              </span>
              <span className={`justify-self-start rounded-full px-1.5 py-0.5 text-[8px] font-bold ${chipTone[r.tone]}`}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
