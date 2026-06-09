import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductTemplate } from "@/components/page/ProductTemplate";
import { productPages } from "@/lib/pages";

export function generateStaticParams() {
  return Object.keys(productPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = productPages[slug];
  if (!page) return { title: "Product not found" };
  return {
    title: `${page.eyebrow} — Restaurant ${page.eyebrow}`,
    description: page.subtitle,
  };
}

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = productPages[slug];
  if (!page) notFound();
  return <ProductTemplate page={page} />;
}
