import { Phone, Video, MoreVertical, Check, Send } from "lucide-react";
import { PhoneFrame } from "./frames";

export function WhatsappMock() {
  return (
    <PhoneFrame>
      <div className="text-left">
        {/* Header */}
        <div className="flex items-center gap-2 bg-[#075E54] px-3 pt-6 pb-2">
          <span className="grid size-7 place-items-center rounded-full bg-white/20 text-[10px] font-black text-white">
            SF
          </span>
          <div className="flex-1">
            <p className="text-[11px] font-semibold text-white">Savour Foods</p>
            <p className="text-[8px] text-white/70">online</p>
          </div>
          <Video className="size-3.5 text-white/80" />
          <Phone className="size-3.5 text-white/80" />
          <MoreVertical className="size-3.5 text-white/80" />
        </div>

        {/* Chat */}
        <div
          className="space-y-1.5 px-2.5 py-3"
          style={{ background: "#E5DDD5", backgroundImage: "radial-gradient(circle at 20% 30%, rgba(0,0,0,0.02) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
        >
          <div className="ml-auto max-w-[78%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-2 py-1.5 shadow-sm">
            <p className="text-[9px] text-ink">Hi! I&apos;d like 2 Zinger Burgers and a Mint Margarita 🍔</p>
            <p className="flex items-center justify-end gap-0.5 text-[7px] text-ink/40">
              7:42 PM <Check className="size-2 text-sky-500" />
            </p>
          </div>

          <div className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-2 py-1.5 shadow-sm">
            <p className="text-[9px] text-ink">Got it! Here&apos;s your order summary 👇</p>
            <p className="text-[7px] text-ink/40">7:42 PM</p>
          </div>

          {/* Order summary bubble */}
          <div className="max-w-[82%] overflow-hidden rounded-lg rounded-tl-none bg-white shadow-sm">
            <div className="bg-[#075E54] px-2 py-1">
              <p className="text-[8px] font-bold text-white">Order #SF-1042</p>
            </div>
            <div className="space-y-1 px-2 py-1.5 text-[8px] text-ink-700">
              <div className="flex justify-between"><span>2× Zinger Burger</span><span>1,380</span></div>
              <div className="flex justify-between"><span>1× Mint Margarita</span><span>220</span></div>
              <div className="mt-1 flex justify-between border-t border-line pt-1 font-bold text-ink">
                <span>Total</span><span>Rs 1,600</span>
              </div>
            </div>
            <div className="px-2 pb-2">
              <span className="block rounded bg-[#25D366] py-1 text-center text-[8px] font-bold text-white">
                Confirm & Pay
              </span>
            </div>
          </div>

          <div className="ml-auto max-w-[60%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-2 py-1.5 shadow-sm">
            <p className="text-[9px] text-ink">Confirmed ✅</p>
            <p className="flex items-center justify-end gap-0.5 text-[7px] text-ink/40">
              7:43 PM <Check className="size-2 text-sky-500" />
            </p>
          </div>
        </div>

        {/* Input */}
        <div className="flex items-center gap-1.5 bg-[#F0F0F0] px-2 py-1.5">
          <div className="flex-1 rounded-full bg-white px-2 py-1 text-[8px] text-muted">Message</div>
          <span className="grid size-5 place-items-center rounded-full bg-[#25D366] text-white" aria-hidden>
            <Send className="size-2.5" />
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}
