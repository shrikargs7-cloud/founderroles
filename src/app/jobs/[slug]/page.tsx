import { Suspense } from "react";
import type { Metadata } from "next";
import { JobDetailClient } from "@/components/job-detail-client";
import { DEMO_JOBS } from "@/lib/demo-data";

export function generateStaticParams() {
  return DEMO_JOBS.map((job) => ({ slug: job.slug }));
}

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = DEMO_JOBS.find((j) => j.slug === slug);
  if (!job) {
    return { title: "Opportunity Details" };
  }
  return {
    title: `${job.title} at ${job.company_name}`,
    description: job.description.slice(0, 155),
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <JobDetailClient slug={slug} />
    </Suspense>
  );
}
