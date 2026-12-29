import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  MapPin,
  Wallet,
} from "lucide-react";
import { VerificationBadge } from "@/components/verification-badge";
import {
  formatDate,
  formatRelativeDate,
  getCompanyInitials,
  isSafeHttpUrl,
} from "@/lib/utils";
import type { Job } from "@/types/database";

interface JobCardProps {
  job: Job;
  isDemo?: boolean;
}

export function JobCard({ job, isDemo = false }: JobCardProps) {
  const verifiedLabel = formatDate(job.last_verified_at);
  const postedLabel = formatRelativeDate(job.created_at);
  const hasLogo = isSafeHttpUrl(job.company_logo);
  const hasCompensation = Boolean(job.compensation && job.compensation.trim());
  const detailHref = isDemo
    ? `/jobs/${job.slug}`
    : `/jobs/view?slug=${encodeURIComponent(job.slug)}`;

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#2563EB]/40 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {hasLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={job.company_logo!}
                alt={`${job.company_name} logo`}
                className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-1"
              />
            ) : (
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#0F172A] font-heading text-xs font-bold tracking-tight text-white"
                aria-hidden="true"
              >
                {getCompanyInitials(job.company_name)}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-600">
                {job.company_name}
              </p>
              <p className="text-xs font-medium text-[#2563EB]">{job.category}</p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <VerificationBadge status={job.verification_status} />
            {isDemo && (
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                Demo
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
          <Link href={detailHref} className="hover:underline">
            {job.title}
          </Link>
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {job.location}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {job.work_mode}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {job.employment_type}
          </span>
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {job.experience_required}
          </span>
        </div>

        {hasCompensation && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F172A]">
            <Wallet className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            {job.compensation}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {verifiedLabel
            ? `Verified ${verifiedLabel}`
            : `Posted ${postedLabel ?? "recently"}`}
        </span>

        <Link
          href={detailHref}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] transition-colors hover:text-blue-700"
        >
          View Details
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
