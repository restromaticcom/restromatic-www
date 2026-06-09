import { cn } from "@/lib/utils";
import { Placeholder } from "@/components/ui/primitives";
import { DashboardMock } from "./DashboardMock";
import { StorefrontMock } from "./StorefrontMock";
import { PosMock } from "./PosMock";
import { WhatsappMock } from "./WhatsappMock";
import { BuilderMock } from "./BuilderMock";
import { AiMock } from "./AiMock";
import { FbrMock } from "./FbrMock";
import { ZonesMock } from "./ZonesMock";
import { KdsMock } from "./KdsMock";
import { InventoryMock } from "./InventoryMock";
import { AnalyticsMock } from "./AnalyticsMock";
import { LoyaltyMock } from "./LoyaltyMock";

/**
 * Maps a free-text `name` (the old Placeholder label) to a believable coded
 * UI mockup by keyword match. Falls back to <Placeholder> for unknown names.
 */
export function Mock({ name, className }: { name: string; className?: string }) {
  const n = name.toLowerCase();

  const Comp: React.ComponentType | null = (() => {
    if (n.includes("pos") || n.includes("counter")) return PosMock;
    if (n.includes("whatsapp")) return WhatsappMock;
    if (n.includes("builder")) return BuilderMock;
    if (n.includes("ai ") || n.includes("ai insights") || n.includes("ai dashboard")) return AiMock;
    if (n.includes("fbr") || n.includes("invoice") || n.includes("tax")) return FbrMock;
    if (n.includes("delivery") || n.includes("zone")) return ZonesMock;
    if (n.includes("kitchen") || n.includes("kds")) return KdsMock;
    if (n.includes("inventory")) return InventoryMock;
    if (n.includes("analytics") || n.includes("report")) return AnalyticsMock;
    if (n.includes("loyalty") || n.includes("offers") || n.includes("reward")) return LoyaltyMock;
    if (n.includes("storefront") || n.includes("ordering website") || n.includes("branded") || n.includes("menu") || n.includes("store") || n.includes("ordering"))
      return StorefrontMock;
    if (n.includes("dashboard")) return DashboardMock;
    return null;
  })();

  if (!Comp) return <Placeholder label={name} className={className} />;

  return (
    <div className={cn("w-full", className)}>
      <Comp />
    </div>
  );
}
