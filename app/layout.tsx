import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const SITE_URL = "https://restromatic.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Restromatic — Your Restaurant, Automatic | Restaurant POS & Online Ordering",
    template: "%s | Restromatic",
  },
  description:
    "Restromatic is Pakistan's all-in-one restaurant operating system: commission-free online ordering, POS, KDS, inventory, delivery zones, loyalty, a no-code website builder, WhatsApp ordering, AI insights and FBR-compliant invoicing — one platform, one dashboard.",
  keywords: [
    "restaurant POS Pakistan",
    "online ordering system",
    "commission free food ordering",
    "FBR POS integration",
    "restaurant management software",
    "Restromatic",
    "KDS",
    "WhatsApp ordering",
  ],
  openGraph: {
    title: "Restromatic — Your Restaurant, Automatic",
    description:
      "The all-in-one restaurant OS for Pakistan: commission-free online ordering, POS, KDS, inventory, loyalty, no-code website builder, WhatsApp ordering, AI insights & FBR-ready invoicing.",
    url: SITE_URL,
    siteName: "Restromatic",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restromatic — Your Restaurant, Automatic",
    description:
      "The all-in-one restaurant OS for Pakistan. Commission-free ordering, POS, KDS, AI, WhatsApp ordering & FBR-ready.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white font-body text-ink-700">
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
