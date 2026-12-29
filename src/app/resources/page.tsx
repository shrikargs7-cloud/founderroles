import { Suspense } from "react";
import type { Metadata } from "next";
import { ResourcesDirectoryClient } from "@/components/resources-directory-client";

export const metadata: Metadata = {
  title: "Career Resources",
  description:
    "Practical guides on Founder's Office, startup Growth & GTM, Strategy & Operations, interview preparation, and early-stage operator skills.",
};

export default function ResourcesPage() {
  return (
    <div className="bg-[#F8FAFC] pb-16">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white" />
          </div>
        }
      >
        <ResourcesDirectoryClient />
      </Suspense>
    </div>
  );
}
