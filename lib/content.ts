// ─────────────────────────────────────────────────────────────────────────
// All marketing copy for restromatic.com — edit here. Icon fields are Lucide
// icon names (mapped in each section). Replace Placeholder labels with real art.
// ─────────────────────────────────────────────────────────────────────────

export const ADMIN_URL = "https://admin.restromatic.com";
export const DEMO_URL = "https://savour.restromatic.com";

export const nav = {
  links: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Why Restromatic", href: "#why" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Join Now", href: "/join" },
  secondary: { label: "Book a Demo", href: "/contact" },
};

export const hero = {
  badge: "Your Restaurant, Automatic",
  title: "Run your entire restaurant from one screen.",
  highlight: "one screen.",
  subtitle:
    "Restromatic is the all-in-one operating system for Pakistani restaurants — commission-free online ordering, a blazing-fast POS, kitchen displays, inventory, loyalty and delivery, all in a single dashboard you actually own.",
  primaryCta: { label: "Start your 14-day free trial", href: ADMIN_URL },
  secondaryCta: { label: "See a live storefront", href: DEMO_URL },
  bullets: ["No commission, ever", "Go live in a day", "FBR-ready invoicing", "24/7 support"],
  rating: "Built for dhabas to multi-branch chains",
};

export const stats = [
  { value: "0%", label: "Commission on your orders" },
  { value: "1 day", label: "Average time to go live" },
  { value: "4", label: "Order channels, one dashboard" },
  { value: "14-day", label: "Free trial, no card needed" },
];

export const workflow = {
  eyebrow: "How it works",
  title: "One connected flow — from order to insight",
  subtitle:
    "Every order, no matter where it comes from, runs through the same pipeline. No double-entry, no missed tickets, no guesswork.",
  steps: [
    { icon: "Globe", title: "Order placed", desc: "From your website, mobile app, WhatsApp, POS counter or a delivery partner — all into one inbox." },
    { icon: "Monitor", title: "Kitchen display", desc: "Tickets appear instantly on the KDS, colour-coded by status so the line never misses a beat." },
    { icon: "Boxes", title: "Stock deducted", desc: "Recipes auto-deduct ingredients in real time, so inventory and food cost stay accurate." },
    { icon: "Bike", title: "Out for delivery", desc: "Assign a rider, share a live tracking link, and the customer follows every step." },
    { icon: "Star", title: "Review & loyalty", desc: "Customers rate the order and earn loyalty points automatically — bringing them back." },
    { icon: "BarChart3", title: "Reports & AI", desc: "Sales, items, staff and forecasts update live, so you make the next decision with data." },
  ],
};

export const features = {
  eyebrow: "Everything in one place",
  title: "Everything you need to run your restaurant — without juggling five systems",
  subtitle:
    "POS, online ordering, kitchen, inventory, delivery and marketing in a single platform. One login, one source of truth, one bill.",
  items: [
    { icon: "Store", title: "Lightning-fast POS", desc: "Take dine-in, takeaway and delivery orders in seconds with PIN logins, variants, add-ons and split bills. Works offline when the internet drops." },
    { icon: "Globe", title: "Commission-free ordering", desc: "Your own branded ordering website — keep 100% of every sale and 100% of your customer data, instead of handing 30% to an aggregator." },
    { icon: "MonitorPlay", title: "Kitchen Display System", desc: "Send orders straight to the kitchen screen, bump items as they're ready, and keep prep times tight across every station." },
    { icon: "Boxes", title: "Inventory & recipes", desc: "Track ingredients, build recipes, auto-deduct stock on every sale, and get low-stock alerts before you run out." },
    { icon: "MapPinned", title: "Delivery zones & riders", desc: "Draw delivery areas on a map, set per-zone fees and ETAs, assign riders and share live tracking with customers." },
    { icon: "Gift", title: "Loyalty & discounts", desc: "Points that bring customers back, plus a flexible discount engine — promo codes, first-order offers, free delivery and more." },
    { icon: "Building2", title: "Multi-branch control", desc: "Run every outlet from one admin — branch-specific menus, pricing, hours and reporting, all rolled up for the owner." },
    { icon: "BarChart3", title: "Live reports", desc: "Revenue, top items, staff performance and channel mix — updated in real time, on any device, wherever you are." },
  ],
};

export const usps = {
  eyebrow: "Why Restromatic",
  title: "Built for Pakistan — and a few years ahead of everyone else",
  subtitle:
    "Most systems give you the basics. Restromatic gives you the edge that actually grows your sales and keeps you compliant.",
  items: [
    {
      icon: "LayoutTemplate",
      tag: "No designer needed",
      title: "Your own website, built by you",
      desc: "A drag-and-drop website builder with templates, themes, colours and sections you control live. Redesign your storefront in minutes — no agency, no developer, no waiting.",
      points: ["4 ready-made templates", "Live drag-and-drop sections", "Your colours, fonts & logo", "Custom domain support"],
      art: "Website builder — live preview",
    },
    {
      icon: "MessageCircle",
      tag: "Where your customers already are",
      title: "Sell on WhatsApp",
      desc: "Let customers browse and order right inside WhatsApp, get instant order confirmations and delivery updates, and re-engage them with broadcasts — the channel every Pakistani customer already uses.",
      points: ["Conversational ordering", "Auto order confirmations", "Delivery status updates", "Marketing broadcasts"],
      art: "WhatsApp ordering chat",
    },
    {
      icon: "Sparkles",
      tag: "Your unfair advantage",
      title: "AI that grows your tickets",
      desc: "AI writes your menu descriptions, suggests smart upsells at checkout, and forecasts demand so you prep the right amount — turning data into bigger orders and less waste.",
      points: ["AI menu content", "Smart checkout upsells", "Demand forecasting", "Wastage insights"],
      art: "AI insights dashboard",
    },
    {
      icon: "ShieldCheck",
      tag: "Stay compliant, sleep easy",
      title: "FBR-ready invoicing",
      desc: "Real-time invoice reporting to FBR and provincial revenue authorities (PRA, SRB, KPRA) with payment-method tax handling — compliance built in, penalties designed out.",
      points: ["FBR digital invoicing", "PRA / SRB / KPRA ready", "Payment-method tax", "Audit-safe records"],
      art: "FBR invoice flow",
    },
  ],
};

export const platform = {
  eyebrow: "Works everywhere",
  title: "Platform-agnostic POS that never goes dark",
  subtitle:
    "Run Restromatic on the hardware you already have — and keep taking orders even when the internet doesn't cooperate.",
  channels: ["Windows", "macOS", "Android", "iPad", "Web browser"],
  highlights: [
    { icon: "WifiOff", title: "Offline mode", desc: "Keep ringing up orders during outages — everything syncs automatically the moment you're back online." },
    { icon: "Printer", title: "Any printer", desc: "Works with the thermal printers and cash drawers you already own — no proprietary hardware lock-in." },
    { icon: "Smartphone", title: "Any device", desc: "Tablet, desktop or phone — the same fast, familiar interface across every screen in your restaurant." },
  ],
};

export const restaurantTypes = {
  eyebrow: "Built for your kind of restaurant",
  title: "From a single dhaba to a multi-city chain",
  subtitle: "Restromatic flexes to how you actually run — fast food, fine dine, cafe, cloud kitchen and beyond.",
  types: [
    { icon: "Beef", name: "Fast Food & QSR" },
    { icon: "UtensilsCrossed", name: "Desi & BBQ" },
    { icon: "Coffee", name: "Cafes & Bakeries" },
    { icon: "ChefHat", name: "Fine Dining" },
    { icon: "Soup", name: "Cloud Kitchens" },
    { icon: "Pizza", name: "Pizzerias" },
    { icon: "IceCream", name: "Dessert & Sweets" },
    { icon: "Truck", name: "Food Trucks" },
  ],
};

export const pricing = {
  eyebrow: "Simple, honest pricing",
  title: "Plans that scale with you — never a cut of your sales",
  subtitle: "Every plan is commission-free and includes a 14-day free trial. No card required to start.",
  note: "Prices in PKR / month, billed monthly. Annual billing saves you two months.",
  tiers: [
    {
      name: "Starter",
      price: "4,999",
      tagline: "For a single outlet getting online.",
      cta: "Start free trial",
      featured: false,
      features: ["1 branch", "1 POS terminal", "Up to 50 menu items", "Commission-free ordering website", "Basic reports", "WhatsApp confirmations", "Email support"],
    },
    {
      name: "Growth",
      price: "9,999",
      tagline: "For growing restaurants going multi-channel.",
      cta: "Start free trial",
      featured: true,
      features: ["Up to 3 branches", "3 POS terminals", "Unlimited menu items", "Mobile app", "Loyalty program", "Inventory & recipes", "WhatsApp ordering", "Priority support"],
    },
    {
      name: "Pro",
      price: "19,999",
      tagline: "For established, multi-branch brands.",
      cta: "Start free trial",
      featured: false,
      features: ["Up to 10 branches", "Unlimited POS terminals", "Advanced reports", "AI insights & upsells", "Delivery zones & rider app", "Custom domain", "FBR integration", "Dedicated manager"],
    },
    {
      name: "Enterprise",
      price: "Custom",
      tagline: "For chains that need it all.",
      cta: "Talk to sales",
      featured: false,
      features: ["Unlimited branches", "White-label apps", "API & webhooks", "Custom integrations", "Onboarding & training", "SLA & priority uptime", "Dedicated support channel"],
    },
  ],
};

export const testimonials = {
  eyebrow: "Loved by restaurant owners",
  title: "Restaurants run smoother on Restromatic",
  subtitle: "Placeholder testimonials — share the real ones and we'll drop them in.",
  items: [
    { quote: "We switched off the aggregators and put our own ordering site on Restromatic. Same orders, zero commission — it paid for itself in the first week.", name: "Bilal Ahmed", role: "Owner, Savour Foods", type: "Desi", logo: "Logo" },
    { quote: "The kitchen display alone cut our order errors dramatically. POS, online and delivery all land on one screen — my staff actually like using it.", name: "Hamza Sheikh", role: "Manager, Krispo", type: "Fast Food", logo: "Logo" },
    { quote: "I redesigned our whole ordering website myself in an afternoon, no developer. The templates look better than what we paid an agency for.", name: "Sara Khan", role: "Founder, Froth Cafe", type: "Cafe", logo: "Logo" },
    { quote: "Live inventory and recipe costing finally gave us control over food cost. We can see exactly where the money goes, branch by branch.", name: "Zain Abbas", role: "Director, NY-212", type: "Fine Dine", logo: "Logo" },
  ],
};

export const faq = {
  eyebrow: "Questions, answered",
  title: "Everything you might be wondering",
  items: [
    { q: "Do you really charge zero commission?", a: "Yes. Restromatic is a flat monthly subscription. Every order through your own website, app, WhatsApp or POS is 100% yours — we never take a percentage of your sales." },
    { q: "How long does it take to get started?", a: "Most restaurants go live within a day. We help you set up your menu, branches and branding, and you can import items in bulk. Your ordering website is ready the moment your menu is in." },
    { q: "Is Restromatic FBR compliant?", a: "Restromatic is built for FBR digital invoicing and provincial revenue authorities (PRA, SRB, KPRA), including payment-method-specific tax handling, so your invoices report in real time and you stay penalty-safe." },
    { q: "Does the POS work without internet?", a: "Yes. The POS keeps taking orders in offline mode during outages and automatically syncs everything once you're back online — so the counter never stops." },
    { q: "Can I use my own domain?", a: "Absolutely. Run your storefront on your own domain (e.g. yourrestaurant.com) with full branding, or use a free restromatic.com subdomain to start." },
    { q: "Do you support multiple branches?", a: "Yes. Manage every outlet from one dashboard with branch-specific menus, pricing and hours, plus rolled-up reporting for the owner. Plans scale from a single dhaba to large chains." },
    { q: "What payment methods can my customers use?", a: "Cash on delivery, cards, JazzCash and Easypaisa out of the box, with more on the way — configured per restaurant and region." },
    { q: "Is there really a free trial?", a: "Yes — 14 days, full features, no credit card required. Set everything up, take real orders, and decide once you've seen it work." },
  ],
};

export const cta = {
  badge: "Your Restaurant, Automatic",
  title: "Ready to put your restaurant on autopilot?",
  subtitle:
    "Join the restaurants ditching commissions and clutter for one platform that just works. Start free — no card, no commitment, no risk.",
  primary: { label: "Start your free trial", href: ADMIN_URL },
  secondary: { label: "Book a demo", href: "#contact" },
  reassurances: ["14-day free trial", "No credit card required", "Free setup & menu import", "Cancel anytime"],
};

export const contactForm = {
  eyebrow: "Talk to us",
  title: "Book a free demo & consultation",
  subtitle: "Tell us about your restaurant and we'll show you exactly how Restromatic fits — and help you go live.",
  perks: ["Personalised walkthrough", "No commitment required", "Free setup assistance", "Dedicated account manager"],
  outletOptions: ["1", "2–5", "6–10", "11–20", "20+"],
  typeOptions: ["Fast Food / QSR", "Desi / BBQ", "Cafe / Bakery", "Fine Dining", "Cloud Kitchen", "Food Truck", "Other"],
};

export const footer = {
  blurb: "The all-in-one restaurant operating system for Pakistan — commission-free ordering, POS, kitchen, inventory and delivery in one platform.",
  columns: [
    { title: "Product", links: [
      { label: "Online Ordering", href: "#features" },
      { label: "Point of Sale", href: "#features" },
      { label: "Kitchen Display", href: "#features" },
      { label: "Inventory", href: "#features" },
      { label: "Delivery & Riders", href: "#features" },
      { label: "Website Builder", href: "#why" },
    ]},
    { title: "Company", links: [
      { label: "Why Restromatic", href: "#why" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Book a demo", href: "#contact" },
    ]},
    { title: "Get started", links: [
      { label: "Start free trial", href: ADMIN_URL },
      { label: "View a live store", href: DEMO_URL },
      { label: "Admin login", href: ADMIN_URL },
    ]},
  ],
  legal: ["Privacy Policy", "Terms of Service", "Refund Policy"],
  socials: ["Facebook", "Instagram", "Linkedin"],
};

export const commission = {
  eyebrow: "Keep what you earn",
  title: "Stop handing 30% to the aggregators.",
  highlight: "30%",
  subtitle:
    "Every order on your own website, app, WhatsApp or POS is 100% yours — your sales, your margins, your customers. We charge a flat monthly fee, never a cut.",
  aggregator: {
    label: "With aggregators",
    points: ["Up to 30% commission on every order", "You never own the customer", "Your brand buried in a marketplace", "Stuck in constant price wars"],
  },
  restromatic: {
    label: "With Restromatic",
    points: ["0% commission — a flat monthly fee", "Own every customer and their data", "Your brand, storefront and domain", "Keep your full margin"],
  },
  callout: {
    stat: "Rs 300,000",
    text: "kept every month on Rs 1,000,000 of orders that would otherwise go to a 30% aggregator.",
  },
};

export const pakistan = {
  eyebrow: "Built for Pakistan",
  title: "Made for how Pakistan eats.",
  highlight: "Pakistan",
  subtitle: "Local payments, WhatsApp, Urdu and FBR compliance — built in from day one, not bolted on later.",
  items: [
    { icon: "Wallet", title: "Local payments", desc: "JazzCash, Easypaisa, card and cash on delivery — ready out of the box." },
    { icon: "ShieldCheck", title: "FBR-ready invoicing", desc: "Real-time reporting to FBR, PRA, SRB & KPRA — penalty-safe." },
    { icon: "MessageCircle", title: "WhatsApp ordering", desc: "Sell on the channel every customer already uses every day." },
    { icon: "Languages", title: "Urdu support", desc: "A storefront and receipts your customers read with ease." },
    { icon: "WifiOff", title: "Offline POS", desc: "Keep selling through outages — it syncs the moment you're back." },
    { icon: "MapPinned", title: "Local delivery", desc: "Zone-based fees and ETAs tuned to your city, area by area." },
  ],
  payments: ["JazzCash", "Easypaisa", "Visa", "Mastercard", "Cash"],
};
