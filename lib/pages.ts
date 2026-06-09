// ─────────────────────────────────────────────────────────────────────────
// Mega-menu structure + data-driven Product & Solution sub-pages.
// Icon fields are Lucide icon name strings.
// ─────────────────────────────────────────────────────────────────────────

import { ADMIN_URL, DEMO_URL } from "./content";

export type MegaItem = { icon: string; title: string; desc: string; href: string; tag?: string };

export const megaProduct: { heading: string; items: MegaItem[] }[] = [
  {
    heading: "Sell & take orders",
    items: [
      { icon: "Globe", title: "Online Ordering", desc: "Commission-free branded ordering site", href: "/product/online-ordering" },
      { icon: "Store", title: "Point of Sale", desc: "Fast POS for dine-in, takeaway & delivery", href: "/product/pos" },
      { icon: "MessageCircle", title: "WhatsApp Ordering", desc: "Let customers order right in chat", href: "/product/whatsapp-ordering", tag: "New" },
      { icon: "LayoutTemplate", title: "Website Builder", desc: "Design your storefront, no code", href: "/product/website-builder", tag: "Popular" },
    ],
  },
  {
    heading: "Run operations",
    items: [
      { icon: "MonitorPlay", title: "Kitchen Display", desc: "Orders straight to the kitchen screen", href: "/product/kitchen-display" },
      { icon: "Boxes", title: "Inventory & Recipes", desc: "Live stock with auto-deduction", href: "/product/inventory" },
      { icon: "MapPinned", title: "Delivery & Riders", desc: "Zones, fees, ETAs & live tracking", href: "/product/delivery" },
      { icon: "Gift", title: "Loyalty & Marketing", desc: "Points, promos & customer retention", href: "/product/loyalty" },
    ],
  },
  {
    heading: "Grow smarter",
    items: [
      { icon: "Sparkles", title: "AI Insights", desc: "Upsells, forecasting & menu content", href: "/product/ai", tag: "New" },
      { icon: "BarChart3", title: "Reports & Analytics", desc: "Real-time sales across every channel", href: "/product/analytics" },
      { icon: "ShieldCheck", title: "FBR Compliance", desc: "Real-time invoicing, penalty-safe", href: "/product/fbr" },
    ],
  },
];

export const megaSolutions: MegaItem[] = [
  { icon: "Beef", title: "Fast Food & QSR", desc: "Speed-first counter & delivery", href: "/solutions/qsr" },
  { icon: "UtensilsCrossed", title: "Desi & BBQ", desc: "Built for Pakistani menus", href: "/solutions/desi" },
  { icon: "Coffee", title: "Cafes & Bakeries", desc: "Cozy ordering & loyalty", href: "/solutions/cafe" },
  { icon: "ChefHat", title: "Fine Dining", desc: "Tables, reservations & service", href: "/solutions/fine-dining" },
  { icon: "Soup", title: "Cloud Kitchens", desc: "Multi-brand, delivery-only", href: "/solutions/cloud-kitchen" },
  { icon: "Building2", title: "Multi-branch Chains", desc: "Centralized control at scale", href: "/solutions/chains" },
];

export const megaFeatured = {
  title: "See a live storefront",
  desc: "Browse a real Restromatic-powered ordering site — menu, cart, checkout and all.",
  cta: "Open Savour Foods",
  href: DEMO_URL,
  art: "Live storefront preview",
};

export type ProductPage = {
  slug: string;
  icon: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  heroArt: string;
  bullets: string[];
  features: { icon: string; title: string; desc: string }[];
  cta: { label: string; href: string };
};

const p = (x: ProductPage) => x;

export const productPages: Record<string, ProductPage> = {
  "online-ordering": p({
    slug: "online-ordering", icon: "Globe", eyebrow: "Online Ordering",
    title: "Take orders on your own site —", highlight: "keep every rupee.",
    subtitle: "A beautiful, branded ordering website with zero commission. Keep 100% of your sales and 100% of your customer data instead of handing 30% to an aggregator.",
    heroArt: "Branded ordering website", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["No commission, ever", "Your own domain", "Live in a day", "Mobile-perfect"],
    features: [
      { icon: "BadgePercent", title: "0% commission", desc: "Flat monthly fee — never a cut of your orders." },
      { icon: "Smartphone", title: "Mobile-first checkout", desc: "Fast, frictionless ordering that converts on any phone." },
      { icon: "Users", title: "Own your customers", desc: "Every order, every contact, every insight stays yours." },
      { icon: "CreditCard", title: "Local payments", desc: "Cash, card, JazzCash & Easypaisa out of the box." },
      { icon: "MapPin", title: "Address & zones", desc: "Smart delivery areas with per-zone fees and ETAs." },
      { icon: "Bell", title: "Live order tracking", desc: "Customers follow their order from kitchen to door." },
    ],
  }),
  "pos": p({
    slug: "pos", icon: "Store", eyebrow: "Point of Sale",
    title: "A POS your staff", highlight: "actually love.",
    subtitle: "Ring up dine-in, takeaway and delivery in seconds — with variants, add-ons, split bills and PIN logins. Works offline when the internet drops.",
    heroArt: "POS order screen", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Offline mode", "Any device", "Any printer", "PIN logins"],
    features: [
      { icon: "Zap", title: "Order in seconds", desc: "Snappy item grid, variants and add-ons keep the line moving." },
      { icon: "WifiOff", title: "Never goes dark", desc: "Keep selling offline; everything syncs when you're back." },
      { icon: "SplitSquareHorizontal", title: "Split & merge bills", desc: "Handle shared tables and group payments effortlessly." },
      { icon: "Printer", title: "Any hardware", desc: "Works with the printers and drawers you already have." },
      { icon: "Users", title: "Staff & shifts", desc: "PIN logins, roles and shift reports for accountability." },
      { icon: "Receipt", title: "FBR-ready receipts", desc: "Compliant invoicing with payment-method tax handling." },
    ],
  }),
  "whatsapp-ordering": p({
    slug: "whatsapp-ordering", icon: "MessageCircle", eyebrow: "WhatsApp Ordering",
    title: "Sell where your customers", highlight: "already are.",
    subtitle: "Let customers browse and order right inside WhatsApp, get instant confirmations and delivery updates, and bring them back with broadcasts — on Pakistan's #1 channel.",
    heroArt: "WhatsApp ordering chat", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Conversational ordering", "Auto confirmations", "Status updates", "Broadcasts"],
    features: [
      { icon: "MessageSquare", title: "Order in chat", desc: "Customers pick items and pay without leaving WhatsApp." },
      { icon: "CheckCheck", title: "Instant confirmations", desc: "Auto order receipts and ETAs the moment they order." },
      { icon: "Truck", title: "Delivery updates", desc: "Out-for-delivery and delivered notifications, automatically." },
      { icon: "Megaphone", title: "Re-engage", desc: "Send offers and bring lapsed customers back with broadcasts." },
      { icon: "QrCode", title: "QR to chat", desc: "Table QR codes open straight into a WhatsApp order." },
      { icon: "ShieldCheck", title: "Opt-in & compliant", desc: "Customers control what they receive." },
    ],
  }),
  "website-builder": p({
    slug: "website-builder", icon: "LayoutTemplate", eyebrow: "Website Builder",
    title: "Design your storefront —", highlight: "no developer needed.",
    subtitle: "A true drag-and-drop builder with templates, themes, colours and sections you control live. Redesign your ordering site in minutes, not weeks.",
    heroArt: "Drag-and-drop website builder", cta: { label: "Try the builder", href: ADMIN_URL },
    bullets: ["4 templates", "Live editing", "Your branding", "Custom domain"],
    features: [
      { icon: "LayoutTemplate", title: "Ready-made templates", desc: "Start from polished designs built for restaurants." },
      { icon: "MousePointerClick", title: "Drag-and-drop sections", desc: "Add, reorder and toggle sections with a live preview." },
      { icon: "Palette", title: "Your colours & fonts", desc: "Match your brand exactly — logo, palette, type, the lot." },
      { icon: "Eye", title: "Live preview", desc: "See every change instantly, exactly as customers will." },
      { icon: "Globe", title: "Custom domain", desc: "Publish on your own domain with one click." },
      { icon: "Sparkles", title: "AI content", desc: "Generate menu copy and section text in seconds." },
    ],
  }),
  "kitchen-display": p({
    slug: "kitchen-display", icon: "MonitorPlay", eyebrow: "Kitchen Display",
    title: "Keep the kitchen", highlight: "in perfect sync.",
    subtitle: "Send every order straight to the kitchen screen, colour-coded by status. Bump items as they're ready and keep prep times tight across every station.",
    heroArt: "Kitchen display screen", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Real-time tickets", "Colour-coded", "Bump to ready", "Per-station"],
    features: [
      { icon: "Timer", title: "Live tickets", desc: "Orders appear instantly with elapsed-time tracking." },
      { icon: "Palette", title: "Colour by status", desc: "New, preparing and ready states are unmistakable." },
      { icon: "CheckCircle2", title: "Bump to ready", desc: "Mark items done and notify staff and customers." },
      { icon: "LayoutGrid", title: "Per-station routing", desc: "Show the right items on the right kitchen screen." },
      { icon: "Volume2", title: "Audible alerts", desc: "Never miss a new ticket on a busy line." },
      { icon: "BarChart3", title: "Prep insights", desc: "Spot bottlenecks with average prep-time reporting." },
    ],
  }),
  "inventory": p({
    slug: "inventory", icon: "Boxes", eyebrow: "Inventory & Recipes",
    title: "Know your food cost —", highlight: "to the gram.",
    subtitle: "Track ingredients, build recipes and auto-deduct stock on every sale. Get low-stock alerts before you run out and protect your margins.",
    heroArt: "Inventory dashboard", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Live stock", "Auto-deduction", "Recipe costing", "Low-stock alerts"],
    features: [
      { icon: "Boxes", title: "Live stock levels", desc: "See exactly what's on hand across every branch." },
      { icon: "ChefHat", title: "Recipe builder", desc: "Link ingredients to items and see true plate cost." },
      { icon: "RefreshCw", title: "Auto-deduction", desc: "Every sale draws down stock in real time." },
      { icon: "TriangleAlert", title: "Low-stock alerts", desc: "Get warned before you run out of a key ingredient." },
      { icon: "ClipboardList", title: "Stock movements", desc: "Full history of purchases, usage, waste and adjustments." },
      { icon: "TrendingDown", title: "Waste insights", desc: "Cut shrinkage with clear wastage reporting." },
    ],
  }),
  "delivery": p({
    slug: "delivery", icon: "MapPinned", eyebrow: "Delivery & Riders",
    title: "Own your delivery,", highlight: "end to end.",
    subtitle: "Draw delivery zones on a map, set per-zone fees and ETAs, assign riders and share live tracking — no aggregator middleman.",
    heroArt: "Delivery zones map", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Geo-fenced zones", "Per-zone fees", "Rider assignment", "Live tracking"],
    features: [
      { icon: "MapPinned", title: "Geo-fenced zones", desc: "Draw exactly where you deliver, area by area." },
      { icon: "BadgeDollarSign", title: "Per-zone pricing", desc: "Set delivery fees, minimums and ETAs per zone." },
      { icon: "Bike", title: "Rider assignment", desc: "Assign orders to riders and track their workload." },
      { icon: "Navigation", title: "Live tracking", desc: "Customers follow their rider in real time." },
      { icon: "LocateFixed", title: "Address detection", desc: "Auto-detect the customer's area and serving branch." },
      { icon: "Clock", title: "Accurate ETAs", desc: "Set realistic delivery times that build trust." },
    ],
  }),
  "loyalty": p({
    slug: "loyalty", icon: "Gift", eyebrow: "Loyalty & Marketing",
    title: "Turn first orders into", highlight: "regulars.",
    subtitle: "Reward customers with points, run a flexible discount engine, and bring them back with targeted offers — all built in, no extra tools.",
    heroArt: "Loyalty & offers", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Points program", "Promo codes", "First-order offers", "Free delivery"],
    features: [
      { icon: "Gift", title: "Points & rewards", desc: "Auto-award points and let customers redeem at checkout." },
      { icon: "TicketPercent", title: "Discount engine", desc: "Percentage, flat, category and item-level promos." },
      { icon: "UserPlus", title: "First-order offers", desc: "Win new customers with a welcome discount." },
      { icon: "Truck", title: "Free-delivery promos", desc: "Nudge bigger baskets with delivery incentives." },
      { icon: "Repeat", title: "Win-back campaigns", desc: "Re-engage lapsed customers automatically." },
      { icon: "Star", title: "Reviews", desc: "Collect ratings that build trust and repeat orders." },
    ],
  }),
  "ai": p({
    slug: "ai", icon: "Sparkles", eyebrow: "AI Insights",
    title: "AI that grows", highlight: "your tickets.",
    subtitle: "Let AI write your menu, suggest smart upsells at checkout and forecast demand — turning your data into bigger orders and less waste.",
    heroArt: "AI insights dashboard", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Menu content", "Smart upsells", "Demand forecasting", "Waste insights"],
    features: [
      { icon: "PenLine", title: "AI menu content", desc: "Generate descriptions and section copy in seconds." },
      { icon: "TrendingUp", title: "Smart upsells", desc: "Suggest the right add-on at checkout to lift order value." },
      { icon: "LineChart", title: "Demand forecasting", desc: "Predict busy periods so you prep the right amount." },
      { icon: "Recycle", title: "Waste reduction", desc: "Spot over-prep and shrinkage before it costs you." },
      { icon: "Image", title: "AI food photos", desc: "Create appetizing imagery for items without a shoot." },
      { icon: "Brain", title: "Gets smarter", desc: "Accuracy improves as your order history grows." },
    ],
  }),
  "analytics": p({
    slug: "analytics", icon: "BarChart3", eyebrow: "Reports & Analytics",
    title: "Decide with data,", highlight: "in real time.",
    subtitle: "Revenue, top items, staff performance and channel mix — updated live across every branch, on any device, wherever you are.",
    heroArt: "Analytics dashboard", cta: { label: "Start free trial", href: ADMIN_URL },
    bullets: ["Live revenue", "Top items", "By branch", "Any device"],
    features: [
      { icon: "Activity", title: "Live dashboards", desc: "Sales and orders update the moment they happen." },
      { icon: "Trophy", title: "Best sellers", desc: "See what's flying out and what to cut." },
      { icon: "Building2", title: "Branch comparison", desc: "Benchmark outlets and spot what works." },
      { icon: "Users", title: "Staff performance", desc: "Orders and revenue per cashier and shift." },
      { icon: "PieChart", title: "Channel mix", desc: "Understand POS vs web vs app vs delivery." },
      { icon: "Download", title: "Export anything", desc: "CSV exports for your accountant or board." },
    ],
  }),
  "fbr": p({
    slug: "fbr", icon: "ShieldCheck", eyebrow: "FBR Compliance",
    title: "Stay compliant —", highlight: "automatically.",
    subtitle: "Real-time invoice reporting to FBR and provincial authorities (PRA, SRB, KPRA), with payment-method tax handling. Compliance built in, penalties designed out.",
    heroArt: "FBR invoice flow", cta: { label: "Talk to sales", href: "/contact" },
    bullets: ["FBR digital invoicing", "PRA / SRB / KPRA", "Payment-method tax", "Audit-safe"],
    features: [
      { icon: "FileCheck2", title: "Real-time reporting", desc: "Every invoice posts to FBR as the sale completes." },
      { icon: "Landmark", title: "Provincial ready", desc: "PRA, SRB and KPRA integrations supported." },
      { icon: "Coins", title: "Payment-method tax", desc: "Apply the right tax on cash vs card automatically." },
      { icon: "ShieldCheck", title: "Penalty-safe", desc: "Stay on the right side of compliance, always." },
      { icon: "Database", title: "Resilient", desc: "Queues and retries invoices if the FBR API is down." },
      { icon: "ScrollText", title: "Audit-ready records", desc: "Clean, exportable records whenever you need them." },
    ],
  }),
};

export type SolutionPage = {
  slug: string;
  icon: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  heroArt: string;
  highlights: { icon: string; title: string; desc: string }[];
};

const s = (x: SolutionPage) => x;

export const solutionPages: Record<string, SolutionPage> = {
  "qsr": s({
    slug: "qsr", icon: "Beef", eyebrow: "Fast Food & QSR",
    title: "Speed that keeps the", highlight: "queue moving.",
    subtitle: "A POS built for rush hour, online ordering with zero commission, and a kitchen display that keeps every ticket on time.",
    heroArt: "QSR counter & KDS",
    highlights: [
      { icon: "Zap", title: "Lightning POS", desc: "Ring orders in seconds during the lunch rush." },
      { icon: "MonitorPlay", title: "Kitchen display", desc: "Keep prep tight and orders accurate." },
      { icon: "Globe", title: "Commission-free", desc: "Own your online orders and your customers." },
    ],
  }),
  "desi": s({
    slug: "desi", icon: "UtensilsCrossed", eyebrow: "Desi & BBQ",
    title: "Built for", highlight: "Pakistani menus.",
    subtitle: "Variants, add-ons, deals and family platters handled with ease — plus FBR-ready invoicing and WhatsApp ordering your customers already use.",
    heroArt: "Desi menu & deals",
    highlights: [
      { icon: "UtensilsCrossed", title: "Complex menus", desc: "Variants, add-ons and deals, no problem." },
      { icon: "MessageCircle", title: "WhatsApp ordering", desc: "Meet customers on their favourite channel." },
      { icon: "ShieldCheck", title: "FBR-ready", desc: "Stay compliant without the headache." },
    ],
  }),
  "cafe": s({
    slug: "cafe", icon: "Coffee", eyebrow: "Cafes & Bakeries",
    title: "Cozy ordering,", highlight: "loyal regulars.",
    subtitle: "A beautiful storefront, QR-table ordering, and a loyalty program that turns coffee runs into a habit.",
    heroArt: "Cafe storefront",
    highlights: [
      { icon: "QrCode", title: "QR ordering", desc: "Scan-to-order at the table or counter." },
      { icon: "Gift", title: "Loyalty", desc: "Reward regulars and keep them coming back." },
      { icon: "LayoutTemplate", title: "Gorgeous storefront", desc: "Design a site that matches your vibe." },
    ],
  }),
  "fine-dining": s({
    slug: "fine-dining", icon: "ChefHat", eyebrow: "Fine Dining",
    title: "Service that feels", highlight: "effortless.",
    subtitle: "Table management, refined reporting and a polished guest experience across every touchpoint — front of house to back.",
    heroArt: "Fine dining floor plan",
    highlights: [
      { icon: "LayoutGrid", title: "Table management", desc: "Floor map, statuses and per-table billing." },
      { icon: "BarChart3", title: "Deep reporting", desc: "Understand covers, spend and performance." },
      { icon: "Boxes", title: "Cost control", desc: "Recipe costing keeps margins healthy." },
    ],
  }),
  "cloud-kitchen": s({
    slug: "cloud-kitchen", icon: "Soup", eyebrow: "Cloud Kitchens",
    title: "Many brands,", highlight: "one kitchen.",
    subtitle: "Run multiple delivery-only brands from a single operation, with unified orders, inventory and rider dispatch.",
    heroArt: "Cloud kitchen ops",
    highlights: [
      { icon: "Layers", title: "Multi-brand", desc: "Operate several storefronts from one kitchen." },
      { icon: "MapPinned", title: "Delivery-first", desc: "Zones, riders and live tracking built in." },
      { icon: "Boxes", title: "Shared inventory", desc: "One stock pool across every brand." },
    ],
  }),
  "chains": s({
    slug: "chains", icon: "Building2", eyebrow: "Multi-branch Chains",
    title: "Control at", highlight: "scale.",
    subtitle: "Manage every outlet from one dashboard — branch-specific menus and pricing, rolled-up reporting and centralized control.",
    heroArt: "Multi-branch dashboard",
    highlights: [
      { icon: "Building2", title: "Every branch, one place", desc: "Centralized admin across all outlets." },
      { icon: "SlidersHorizontal", title: "Per-branch control", desc: "Menus, pricing and hours by location." },
      { icon: "BarChart3", title: "Rolled-up reporting", desc: "Owner-level visibility across the chain." },
    ],
  }),
};

export const aboutPage = {
  eyebrow: "About Restromatic",
  title: "We're building the operating system for Pakistan's restaurants.",
  subtitle: "From a single dhaba to a multi-city chain, we believe every restaurant deserves world-class technology — without commissions, complexity or compromise.",
  mission: "Restromatic started with a simple frustration: restaurants were losing 30% to aggregators and juggling five disconnected tools to run one kitchen. We set out to build one platform that does it all — ordering, POS, kitchen, inventory, delivery and marketing — that any owner can run themselves.",
  values: [
    { icon: "HandCoins", title: "Commission-free, always", desc: "Your sales are yours. We charge a fair flat fee — never a cut." },
    { icon: "Gauge", title: "Powerful, yet simple", desc: "Enterprise capability that a first-time owner can set up in a day." },
    { icon: "MapPin", title: "Built for Pakistan", desc: "FBR-ready, WhatsApp-native, local payments — made for here." },
    { icon: "Rocket", title: "Always a step ahead", desc: "AI, a no-code builder and more — we ship what's next, first." },
  ],
  stats: [
    { value: "0%", label: "Commission taken" },
    { value: "1 day", label: "Typical go-live" },
    { value: "24/7", label: "Support" },
    { value: "4", label: "Order channels unified" },
  ],
};
