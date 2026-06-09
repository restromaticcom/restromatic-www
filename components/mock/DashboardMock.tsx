import {
  LayoutDashboard, UtensilsCrossed, ListOrdered, Store, BarChart3, Settings,
  TrendingUp, ShoppingBag, Receipt, UserPlus,
} from "lucide-react";
import { BrowserFrame, Sparkline } from "./frames";

const nav = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: UtensilsCrossed, label: "Menu" },
  { icon: ListOrdered, label: "Orders" },
  { icon: Store, label: "Branches" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

const stats = [
  { icon: TrendingUp, label: "Today Revenue", value: "Rs 248,900", up: "+12.4%" },
  { icon: ShoppingBag, label: "Orders", value: "191", up: "+8" },
  { icon: Receipt, label: "Avg Order", value: "Rs 1,303", up: "+3.1%" },
  { icon: UserPlus, label: "New Customers", value: "23", up: "+5" },
];

const orders = [
  { id: "SF-1042", src: "POS", color: "bg-zinc-100 text-zinc-600", total: "Rs 1,605", status: "Preparing", s: "bg-amber-100 text-amber-700" },
  { id: "SF-1041", src: "WEB", color: "bg-sky-100 text-sky-700", total: "Rs 2,173", status: "On the way", s: "bg-amber-100 text-amber-700" },
  { id: "SF-1040", src: "APP", color: "bg-brand-50 text-brand", total: "Rs 1,028", status: "Ready", s: "bg-emerald-100 text-emerald-700" },
];

export function DashboardMock() {
  return (
    <BrowserFrame url="admin.restromatic.com">
      <div className="grid grid-cols-[132px_1fr] text-left">
        {/* Sidebar */}
        <aside className="hidden flex-col gap-1 bg-ink p-3 sm:flex">
          <div className="mb-3 flex items-center gap-1.5 px-1">
            <span className="grid size-5 place-items-center rounded-md bg-gradient-to-br from-brand to-coral text-[10px] font-black text-white">R</span>
            <span className="text-[11px] font-bold text-white">Restromatic</span>
          </div>
          {nav.map((n) => (
            <div key={n.label} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium ${n.active ? "bg-gradient-to-r from-brand to-coral text-white" : "text-white/55"}`}>
              <n.icon className="size-3.5" /> {n.label}
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="min-w-0 bg-cream/40 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-ink">Dashboard</p>
              <p className="text-[10px] text-muted">Today at a glance — Savour Foods</p>
            </div>
            <div className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-medium text-ink sm:flex">
              <Store className="size-3 text-brand" /> Gulberg ▾
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-white p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="grid size-6 place-items-center rounded-lg bg-brand-50 text-brand"><s.icon className="size-3.5" /></span>
                  <span className="text-[9px] font-semibold text-emerald-600">{s.up}</span>
                </div>
                <p className="text-[9px] text-muted">{s.label}</p>
                <p className="text-xs font-bold text-ink">{s.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-2 grid gap-2 lg:grid-cols-[1.6fr_1fr]">
            {/* Chart */}
            <div className="rounded-xl border border-line bg-white p-3">
              <p className="mb-1 text-[10px] font-bold text-ink">Revenue — last 7 days</p>
              <Sparkline />
              <div className="mt-1 flex justify-between text-[8px] text-muted">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
            {/* Live orders */}
            <div className="rounded-xl border border-line bg-white p-3">
              <p className="mb-2 text-[10px] font-bold text-ink">Live Orders</p>
              <div className="space-y-1.5">
                {orders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold text-ink">{o.id}</span>
                      <span className={`rounded px-1 py-0.5 text-[8px] font-bold ${o.color}`}>{o.src}</span>
                    </div>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${o.s}`}>{o.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
