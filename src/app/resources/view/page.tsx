import { Suspense } from "react";
import type { Metadata } from "next";
import { ResourceDetailClient } from "@/components/resource-detail-client";

export const metadata: Metadata = {
  title: "Career Resource",
  description: "Read startup operator career guides on FounderRoles.in.",
};

export default function ResourceViewPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <ResourceDetailClient />
    </Suspense>
  );
}
