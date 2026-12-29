"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  JOB_CATEGORIES,
  WORK_MODES,
} from "@/types/database";

interface JobsFilterBarProps {
  companies: string[];
  locations: string[];
}

export function JobsFilterBar({ companies, locations }: JobsFilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = searchParams.get("category") ?? "";
  const currentCompany = searchParams.get("company") ?? "";
  const currentLocation = searchParams.get("location") ?? "";
  const currentWorkMode = searchParams.get("work_mode") ?? "";
  const currentEmploymentType = searchParams.get("employment_type") ?? "";
  const currentExperience = searchParams.get("experience") ?? "";
  const currentCompOnly = searchParams.get("compensation_only") === "1";

  const hasActiveFilters = Boolean(
    searchParams.get("q") ||
      currentCategory ||
      currentCompany ||
      currentLocation ||
      currentWorkMode ||
      currentEmploymentType ||
      currentExperience ||
      currentCompOnly
  );

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value.trim() === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
      // Reset to page 1 on filter change
      params.delete("page");
      const qs = params.toString();
      router.push(qs ? `/jobs?${qs}` : "/jobs");
    },
    [router, searchParams]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ q: query });
  };

  const handleReset = () => {
    setQuery("");
    router.push("/jobs");
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      {/* Search Row */}
      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by job title, company, or keyword..."
            aria-label="Search opportunities"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:flex-none"
          >
            Search
          </button>
          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
          </button>
        </div>
      </form>

      {/* Filter Controls */}
      <div
        className={`${
          showFilters ? "mt-4 grid" : "hidden lg:mt-4 lg:grid"
        } gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4`}
      >
        <div>
          <label
            htmlFor="filter-category"
            className="block text-xs font-medium text-slate-600"
          >
            Category
          </label>
          <select
            id="filter-category"
            value={currentCategory}
            onChange={(e) => updateParams({ category: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">All categories</option>
            {JOB_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-company"
            className="block text-xs font-medium text-slate-600"
          >
            Company
          </label>
          <select
            id="filter-company"
            value={currentCompany}
            onChange={(e) => updateParams({ company: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">All companies</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-location"
            className="block text-xs font-medium text-slate-600"
          >
            Location
          </label>
          <select
            id="filter-location"
            value={currentLocation}
            onChange={(e) => updateParams({ location: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">All locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-work-mode"
            className="block text-xs font-medium text-slate-600"
          >
            Work mode
          </label>
          <select
            id="filter-work-mode"
            value={currentWorkMode}
            onChange={(e) => updateParams({ work_mode: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">Any work mode</option>
            {WORK_MODES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-employment-type"
            className="block text-xs font-medium text-slate-600"
          >
            Employment type
          </label>
          <select
            id="filter-employment-type"
            value={currentEmploymentType}
            onChange={(e) => updateParams({ employment_type: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">Full-time &amp; Internship</option>
            {EMPLOYMENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-experience"
            className="block text-xs font-medium text-slate-600"
          >
            Experience level
          </label>
          <select
            id="filter-experience"
            value={currentExperience}
            onChange={(e) => updateParams({ experience: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">All experience levels</option>
            {EXPERIENCE_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end pb-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={currentCompOnly}
              onChange={(e) =>
                updateParams({
                  compensation_only: e.target.checked ? "1" : null,
                })
              }
              className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
            Disclosed compensation only
          </label>
        </div>

        <div className="flex items-end justify-end">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
