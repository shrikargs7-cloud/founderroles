import { Suspense } from "react";
import type { Metadata } from "next";
import { ResourceDetailClient } from "@/components/resource-detail-client";
import { DEMO_RESOURCES } from "@/lib/demo-data";

export function generateStaticParams() {
  return DEMO_RESOURCES.map((r) => ({ slug: r.slug }));
}

interface ResourceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ResourceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = DEMO_RESOURCES.find((r) => r.slug === slug);
  if (!resource) {
    return { title: "Career Resource" };
  }
  return {
    title: resource.title,
    description: resource.excerpt,
  };
}

export default async function ResourceDetailPage({
  params,
}: ResourceDetailPageProps) {
  const { slug } = await params;
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <ResourceDetailClient slug={slug} />
    </Suspense>
  );
}
