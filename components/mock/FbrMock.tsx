import { CheckCircle2, ShieldCheck } from "lucide-react";

const lines = [
  { name: "Zinger Stacker × 2", price: "1,380" },
  { name: "Loaded Fries × 1", price: "340" },
  { name: "Mint Margarita × 2", price: "440" },
];

export function FbrMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white text-left shadow-xl shadow-ink/5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-line bg-cream/50 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-ink text-[10px] font-black text-white">SF</span>
          <div>
            <p className="text-[11px] font-bold text-ink">Savour Foods</p>
            <p className="text-[8px] text-muted">Invoice #SF-1042 · 09 Jun 2026</p>
          </div>
        </div>
        <span className="rounded-md bg-white px-1.5 py-1 text-[8px] font-mono font-semibold text-ink-700">
          POS-7741-0042
        </span>
      </div>

      {/* Lines */}
      <div className="px-4 py-3">
        <div className="space-y-1.5">
          {lines.map((l) => (
            <div key={l.name} className="flex justify-between text-[10px]">
              <span className="text-ink-700">{l.name}</span>
              <span className="font-semibold text-ink">{l.price}</span>
            </div>
          ))}
        </div>

        <div className="my-2.5 border-t border-dashed border-line" />

        <div className="space-y-1 text-[10px]">
          <div className="flex justify-between text-muted"><span>Subtotal</span><span>2,160</span></div>
          <div className="flex justify-between text-muted"><span>Sales tax (5%)</span><span>108</span></div>
          <div className="flex justify-between text-muted"><span>FBR levy (1%)</span><span>22</span></div>
        </div>

        <div className="mt-2 flex justify-between rounded-lg bg-brand-50 px-2.5 py-2 text-[12px] font-bold text-ink">
          <span>Total payable</span>
          <span>Rs 2,290</span>
        </div>
      </div>

      {/* FBR status */}
      <div className="flex items-center justify-between border-t border-line bg-emerald/5 px-4 py-2.5">
        <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald">
          <CheckCircle2 className="size-3.5" /> Reported to FBR
        </span>
        <span className="flex items-center gap-1 text-[8px] font-medium text-muted">
          <ShieldCheck className="size-3" /> Invoice #INV-3391827
        </span>
      </div>
    </div>
  );
}
