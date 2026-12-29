"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Wallet,
} from "lucide-react";
import { VerificationBadge } from "@/components/verification-badge";
import { fetchJobBySlug } from "@/lib/client-data";
import { DEMO_JOBS } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate, getCompanyInitials, isSafeHttpUrl } from "@/lib/utils";
import type { Job } from "@/types/database";

interface JobDetailClientProps {
  slug?: string;
}

export function JobDetailClient({ slug: propSlug }: JobDetailClientProps) {
  const searchParams = useSearchParams();
  const slug = propSlug ?? searchParams.get("slug") ?? "";
  const configured = isSupabaseConfigured();

  const initialDemo = !configured
    ? DEMO_JOBS.find((j) => j.slug === slug) ?? null
    : null;

  const [result, setResult] = useState<{
    slug: string;
    job: Job | null;
    isDemo: boolean;
  } | null>(
    !configured ? { slug, job: initialDemo, isDemo: true } : null
  );

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    fetchJobBySlug(slug).then((res) => {
      if (cancelled) return;
      setResult({ slug, job: res.data, isDemo: res.isDemo });
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const loading = Boolean(slug) && (!result || result.slug !== slug);
  const job = result && result.slug === slug ? result.job : null;
  const isDemo = result ? result.isDemo : !configured;

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
        <div className="mt-8 h-72 animate-pulse rounded-xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <h1 className="font-heading text-2xl font-bold text-[#0F172A]">
            Opportunity not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This role may have been removed or the link may be incorrect.
          </p>
          <Link
            href="/jobs"
            className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse All Opportunities
          </Link>
        </div>
      </div>
    );
  }

  const isExpired = job.verification_status === "expired";
  const hasLogo = isSafeHttpUrl(job.company_logo);
  const hasSafeApplyUrl = isSafeHttpUrl(job.application_url);
  const lastVerifiedLabel = formatDate(job.last_verified_at);
  const deadlineLabel = formatDate(job.application_deadline);
  const postedLabel = formatDate(job.created_at);
  const hasCompensation = Boolean(job.compensation && job.compensation.trim());

  return (
    <div className="bg-[#F8FAFC] pb-16">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all opportunities
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              {hasLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.company_logo!}
                  alt={`${job.company_name} logo`}
                  className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1.5"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] font-heading text-base font-bold text-white">
                  {getCompanyInitials(job.company_name)}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#2563EB]">
                    {job.category}
                  </span>
                  <VerificationBadge status={job.verification_status} />
                  {isDemo && (
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-amber-900">
                      Demo Listing
                    </span>
                  )}
                </div>
                <h1 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  {job.title}
                </h1>
                <p className="mt-1 text-base font-medium text-slate-700">
                  {job.company_name}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              {isExpired ? (
                <span className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700">
                  Applications Closed
                </span>
              ) : hasSafeApplyUrl ? (
                <a
                  href={job.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Apply on Company Website
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-medium text-slate-600">
                  Application link unavailable
                </span>
              )}
            </div>
          </div>

          {isExpired && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div>
                <p className="font-semibold">This opportunity has expired.</p>
                <p className="mt-0.5">
                  We keep past listings visible for reference. Browse active
                  roles in the{" "}
                  <Link href="/jobs" className="font-semibold underline">
                    opportunities directory
                  </Link>
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-8 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#0F172A]">
              Role Overview
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base">
              {job.description}
            </p>
          </section>

          {job.responsibilities.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Key Responsibilities
              </h2>
              <ul className="mt-4 space-y-3">
                {job.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {job.requirements.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Required Skills &amp; Eligibility
              </h2>
              <ul className="mt-4 space-y-3">
                {job.requirements.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#0F172A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-heading text-base font-bold text-[#0F172A]">
              Role Details
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <dt className="text-xs text-[#94A3B8]">Location &amp; Mode</dt>
                  <dd className="font-medium text-[#0F172A]">
                    {job.location} · {job.work_mode}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <dt className="text-xs text-[#94A3B8]">
                    Type &amp; Experience
                  </dt>
                  <dd className="font-medium text-[#0F172A]">
                    {job.employment_type} · {job.experience_required}
                  </dd>
                </div>
              </div>

              {hasCompensation && (
                <div className="flex items-start gap-3">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <dt className="text-xs text-[#94A3B8]">
                      Compensation (disclosed)
                    </dt>
                    <dd className="font-medium text-[#0F172A]">
                      {job.compensation}
                    </dd>
                  </div>
                </div>
              )}

              {deadlineLabel && (
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <dt className="text-xs text-[#94A3B8]">
                      Application Deadline
                    </dt>
                    <dd className="font-medium text-[#0F172A]">
                      {deadlineLabel}
                    </dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <dt className="text-xs text-[#94A3B8]">Last Checked</dt>
                  <dd className="font-medium text-[#0F172A]">
                    {lastVerifiedLabel ?? "Not yet verified"}
                  </dd>
                  {postedLabel && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      Posted {postedLabel}
                    </p>
                  )}
                </div>
              </div>
            </dl>

            <div className="mt-6 border-t border-slate-100 pt-5">
              {!isExpired && hasSafeApplyUrl ? (
                <a
                  href={job.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Apply on Company Website
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/jobs"
                  className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
                >
                  Browse Active Roles
                </Link>
              )}
              <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                FounderRoles redirects you directly to the employer&apos;s
                application page.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-heading text-sm font-semibold text-[#0F172A]">
              About Verification Status
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              We never fabricate compensation, deadlines, or verification status.
              Listings are marked{" "}
              <span className="font-semibold text-emerald-700">
                Verified Active
              </span>{" "}
              only after a team member checks the employer page directly.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
