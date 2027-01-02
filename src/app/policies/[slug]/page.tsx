import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { PolicyDocumentView } from "@/components/PolicyDocumentView";
import { findPolicyBySlug } from "@/lib/legal-policies";

interface PolicySlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PolicySlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = findPolicyBySlug(slug);
  if (!doc) {
    return { title: "Chính sách", robots: { index: false, follow: false } };
  }
  return {
    title: doc.shortTitle,
    description: doc.summary,
  };
}

export default async function PolicySlugPage({ params }: PolicySlugPageProps) {
  const { slug } = await params;
  const clean = slug.trim().toLowerCase();

  if (clean === "privacy") redirect("/privacy");
  if (clean === "terms" || clean === "operating-conditions") redirect("/terms");

  const doc = findPolicyBySlug(clean);
  if (!doc) notFound();

  return (
    <SiteShell>
      <PolicyDocumentView doc={doc} />
    </SiteShell>
  );
}
