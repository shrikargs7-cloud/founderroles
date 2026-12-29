"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BookOpen } from "lucide-react";
import { ResourceCard } from "@/components/resource-card";
import { fetchPublishedResources } from "@/lib/client-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";
import { RESOURCE_CATEGORIES, type Resource } from "@/types/database";

export function ResourcesDirectoryClient() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? undefined;
  const activeCategory =
    category &&
    RESOURCE_CATEGORIES.includes(
      category as (typeof RESOURCE_CATEGORIES)[number]
    )
      ? category
      : undefined;

  const configured = isSupabaseConfigured();
  const categoryKey = activeCategory ?? "__all__";
  const [result, setResult] = useState<{
    key: string;
    resources: Resource[];
    isDemo: boolean;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPublishedResources(activeCategory).then((res) => {
      if (cancelled) return;
      setResult({
        key: categoryKey,
        resources: res.data,
        isDemo: res.isDemo,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [activeCategory, categoryKey]);

  const loading = !result || result.key !== categoryKey;
  const resources = result?.resources ?? [];
  const isDemo = result?.isDemo ?? !configured;

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Career Knowledge
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Startup Career Resources
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Clear, practical guides to understand unconventional startup roles,
            sharpen core operator skills, and prepare thoughtfully for founder
            interviews.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/resources"
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                !activeCategory
                  ? "border-[#0F172A] bg-[#0F172A] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              All Topics
            </Link>
            {RESOURCE_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/resources?category=${encodeURIComponent(cat)}`}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  activeCategory === cat
                    ? "border-[#2563EB] bg-[#2563EB] text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {isDemo && (
          <div className="mb-6 flex justify-end">
            <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
              Showing labeled demo articles
            </span>
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : resources.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isDemo={isDemo}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 font-heading text-lg font-semibold text-[#0F172A]">
              No published guides in this category yet
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Check back soon or browse all available startup career resources.
            </p>
            <Link
              href="/resources"
              className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              View All Resources
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
