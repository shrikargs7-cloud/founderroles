import { Suspense } from "react";
import type { Metadata } from "next";
import { JobDetailClient } from "@/components/job-detail-client";

export const metadata: Metadata = {
  title: "Opportunity Details",
  description: "View verified startup opportunity details on FounderRoles.in.",
};

export default function JobViewPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <JobDetailClient />
    </Suspense>
  );
}
