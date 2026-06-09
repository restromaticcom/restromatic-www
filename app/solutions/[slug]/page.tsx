import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionTemplate } from "@/components/page/SolutionTemplate";
import { solutionPages } from "@/lib/pages";

export function generateStaticParams() {
  return Object.keys(solutionPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = solutionPages[slug];
  if (!page) return { title: "Solution not found" };
  return {
    title: `${page.eyebrow} — Restaurant software`,
    description: page.subtitle,
  };
}

export default async function SolutionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = solutionPages[slug];
  if (!page) notFound();
  return <SolutionTemplate page={page} />;
}
