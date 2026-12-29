import { Suspense } from "react";
import type { Metadata } from "next";
import { JobsDirectoryClient } from "@/components/jobs-directory-client";

export const metadata: Metadata = {
  title: "Explore Startup Jobs",
  description:
    "Search curated startup opportunities in Founder's Office, Chief of Staff, Growth & GTM, Strategy & Operations, Business Development, and Founding Generalist roles across India.",
};

export default function JobsPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Opportunities Directory
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Explore Startup Opportunities
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Curated early-career roles across Founder&apos;s Office, Chief of
            Staff, Growth &amp; GTM, Strategy &amp; Operations, Business
            Development, and Founding Generalist tracks.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="h-32 animate-pulse rounded-xl border border-slate-200 bg-white" />
          </div>
        }
      >
        <JobsDirectoryClient />
      </Suspense>
    </div>
  );
}
