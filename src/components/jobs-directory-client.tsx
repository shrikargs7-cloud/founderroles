"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, SearchX } from "lucide-react";
import { JobCard } from "@/components/job-card";
import { JobsFilterBar } from "@/components/jobs-filter-bar";
import { fetchJobFilterOptions, fetchJobs } from "@/lib/client-data";
import { DEMO_JOBS } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Job } from "@/types/database";

const DEMO_COMPANIES = Array.from(
  new Set(DEMO_JOBS.map((j) => j.company_name))
).sort();
const DEMO_LOCATIONS = Array.from(
  new Set(DEMO_JOBS.map((j) => j.location))
).sort();

export function JobsDirectoryClient() {
  const searchParams = useSearchParams();
  const configured = isSupabaseConfigured();

  const filters = useMemo(
    () => ({
      q: searchParams.get("q") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      company: searchParams.get("company") ?? undefined,
      location: searchParams.get("location") ?? undefined,
      work_mode: searchParams.get("work_mode") ?? undefined,
      employment_type: searchParams.get("employment_type") ?? undefined,
      experience: searchParams.get("experience") ?? undefined,
      compensation_only: searchParams.get("compensation_only") === "1",
      page: Number(searchParams.get("page") ?? 1) || 1,
      pageSize: 12,
    }),
    [searchParams]
  );

  const filterKey = JSON.stringify(filters);
  const [result, setResult] = useState<{
    key: string;
    items: Job[];
    total: number;
    page: number;
    totalPages: number;
    isDemo: boolean;
    error: string | null;
  } | null>(null);
  const [companies, setCompanies] = useState<string[]>(
    configured ? [] : DEMO_COMPANIES
  );
  const [locations, setLocations] = useState<string[]>(
    configured ? [] : DEMO_LOCATIONS
  );

  useEffect(() => {
    let cancelled = false;
    fetchJobFilterOptions().then((opts) => {
      if (cancelled) return;
      setCompanies(opts.companies);
      setLocations(opts.locations);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchJobs(filters).then((res) => {
      if (cancelled) return;
      setResult({
        key: filterKey,
        items: res.data.items,
        total: res.data.total,
        page: res.data.page,
        totalPages: res.data.totalPages,
        isDemo: res.isDemo,
        error: res.error ?? null,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [filters, filterKey]);

  const loading = !result || result.key !== filterKey;
  const items = result?.items ?? [];
  const total = result?.total ?? 0;
  const page = result?.page ?? 1;
  const totalPages = result?.totalPages ?? 1;
  const isDemo = result?.isDemo ?? !configured;
  const error = result?.error ?? null;

  const buildPageHref = (nextPage: number) => {
    const qs = new URLSearchParams(searchParams.toString());
    qs.set("page", String(nextPage));
    return `/jobs?${qs.toString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <JobsFilterBar companies={companies} locations={locations} />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Showing <strong className="text-[#0F172A]">{items.length}</strong> of{" "}
          <strong className="text-[#0F172A]">{total}</strong>{" "}
          {total === 1 ? "opportunity" : "opportunities"}
          {filters.category ? (
            <>
              {" "}
              in{" "}
              <span className="font-semibold text-[#2563EB]">
                {filters.category}
              </span>
            </>
          ) : null}
        </p>
        {isDemo && (
          <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
            Showing labeled demo listings
          </span>
        )}
      </div>

      {error && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Unable to load listings</p>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-60 animate-pulse rounded-xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : items.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((job) => (
            <JobCard key={job.id} job={job} isDemo={isDemo} />
          ))}
        </div>
      ) : (
        !error && (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <SearchX className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 font-heading text-lg font-semibold text-[#0F172A]">
              No matching opportunities found
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
              Try clearing one or more filters or broadening your search query.
            </p>
            <Link
              href="/jobs"
              className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Reset All Filters
            </Link>
          </div>
        )
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={buildPageHref(page - 1)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
            >
              Previous
            </Link>
          )}
          <span className="px-3 text-sm text-slate-600">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={buildPageHref(page + 1)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
