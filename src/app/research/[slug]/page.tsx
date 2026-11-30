import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Redirect } from "@/components/ui/Redirect";
import { researchRedirects } from "@/content/redirects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(researchRedirects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const target = researchRedirects[slug];
  return { title: "Moved", robots: { index: false }, alternates: target ? { canonical: target.to } : undefined };
}

export default async function OldResearchPage({ params }: Props) {
  const { slug } = await params;
  const target = researchRedirects[slug];
  if (!target) notFound();
  return <Redirect to={target.to} label={target.label} />;
}
