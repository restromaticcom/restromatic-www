import { Star, Plus, ShoppingBag, Clock } from "lucide-react";
import { BrowserFrame } from "./frames";

const cats = ["Popular", "Burgers", "Pizza", "Sides", "Drinks"];
const items = [
  { name: "Zinger Stacker", desc: "Crispy fillet · cheese · slaw", price: "Rs 690" },
  { name: "Loaded Fries", desc: "Cheese · jalapeño · ranch", price: "Rs 340" },
  { name: "Mint Margarita", desc: "Fresh · 400ml", price: "Rs 220" },
];

export function StorefrontMock() {
  return (
    <BrowserFrame url="order.savourfoods.pk">
      <div className="grid grid-cols-[1fr_150px] text-left">
        {/* Menu */}
        <div className="min-w-0">
          {/* Restaurant header */}
          <div className="relative h-16 bg-gradient-to-br from-brand to-coral">
            <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
            <div className="absolute -bottom-4 left-3 flex items-center gap-2">
              <span className="grid size-10 place-items-center rounded-xl border-2 border-white bg-ink text-sm font-black text-white shadow-md">
                SF
              </span>
            </div>
          </div>
          <div className="px-3 pt-5 pb-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-ink">Savour Foods</p>
              <span className="flex items-center gap-1 rounded-full bg-amber/10 px-1.5 py-0.5 text-[9px] font-bold text-amber">
                <Star className="size-2.5 fill-current" /> 4.8
              </span>
            </div>
            <p className="flex items-center gap-1 text-[10px] text-muted">
              <Clock className="size-2.5" /> 25–35 min · Free delivery
            </p>
          </div>

          {/* Category pills */}
          <div className="flex gap-1.5 overflow-hidden px-3 pb-2">
            {cats.map((c, i) => (
              <span
                key={c}
                className={`whitespace-nowrap rounded-full px-2 py-1 text-[9px] font-semibold ${
                  i === 0 ? "bg-brand text-white" : "border border-line bg-white text-ink-700"
                }`}
              >
                {c}
              </span>
            ))}
          </div>

          {/* Items */}
          <div className="space-y-1.5 px-3 pb-3">
            {items.map((it) => (
              <div key={it.name} className="flex items-center gap-2 rounded-xl border border-line bg-white p-2">
                <div className="size-9 shrink-0 rounded-lg bg-gradient-to-br from-blush to-cream" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-ink">{it.name}</p>
                  <p className="truncate text-[9px] text-muted">{it.desc}</p>
                  <p className="text-[10px] font-bold text-ink">{it.price}</p>
                </div>
                <button className="grid size-6 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand" aria-label={`Add ${it.name}`}>
                  <Plus className="size-3.5" strokeWidth={2.5} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart */}
        <aside className="border-l border-line bg-cream/40 p-2.5">
          <p className="mb-2 flex items-center gap-1 text-[10px] font-bold text-ink">
            <ShoppingBag className="size-3 text-brand" /> Cart
          </p>
          <div className="space-y-1.5 text-[9px]">
            <div className="flex justify-between text-ink-700">
              <span>1× Zinger Stacker</span>
              <span className="font-semibold text-ink">690</span>
            </div>
            <div className="flex justify-between text-ink-700">
              <span>1× Loaded Fries</span>
              <span className="font-semibold text-ink">340</span>
            </div>
          </div>
          <div className="my-2 border-t border-line" />
          <div className="flex justify-between text-[10px] font-bold text-ink">
            <span>Total</span>
            <span>Rs 1,030</span>
          </div>
          <button className="mt-2 w-full rounded-lg bg-gradient-to-br from-brand to-coral py-1.5 text-[10px] font-bold text-white shadow-sm">
            Checkout
          </button>
        </aside>
      </div>
    </BrowserFrame>
  );
}
