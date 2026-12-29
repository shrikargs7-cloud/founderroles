"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JobCard } from "@/components/job-card";
import { MentorCard } from "@/components/mentor-card";
import { fetchApprovedMentors, fetchFeaturedJobs } from "@/lib/client-data";
import { DEMO_JOBS, DEMO_MENTORS } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Job, Mentor } from "@/types/database";

const INITIAL_DEMO_JOBS = DEMO_JOBS.filter(
  (j) => j.is_featured && j.verification_status !== "expired"
).slice(0, 6);

const INITIAL_DEMO_MENTORS = DEMO_MENTORS.filter(
  (m) => m.approval_status === "approved"
).slice(0, 3);

export function HomeDynamicSections() {
  const configured = isSupabaseConfigured();
  const [jobs, setJobs] = useState<Job[]>(configured ? [] : INITIAL_DEMO_JOBS);
  const [mentors, setMentors] = useState<Mentor[]>(
    configured ? [] : INITIAL_DEMO_MENTORS
  );
  const [isDemo, setIsDemo] = useState(!configured);
  const [loading, setLoading] = useState(configured);

  useEffect(() => {
    if (!configured) return;
    let cancelled = false;
    Promise.all([fetchFeaturedJobs(6), fetchApprovedMentors(3)]).then(
      ([jobsRes, mentorsRes]) => {
        if (cancelled) return;
        setJobs(jobsRes.data);
        setMentors(mentorsRes.data);
        setIsDemo(jobsRes.isDemo);
        setLoading(false);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [configured]);

  return (
    <>
      {/* Section 4: Featured Opportunities */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Curated Directory
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A]">
                Featured Opportunities
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Recently added startup roles across India with direct links to
                official employer application pages.
              </p>
            </div>
            <Link
              href="/jobs"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
            >
              View All Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-56 animate-pulse rounded-xl border border-slate-200 bg-slate-50"
                />
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} isDemo={isDemo} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-10 text-center">
              <p className="font-heading text-base font-semibold text-[#0F172A]">
                New verified listings are being reviewed
              </p>
              <p className="mt-1 text-sm text-slate-600">
                We only publish real opportunities after review. Check back soon
                or join the community for updates.
              </p>
              <Link
                href="/community"
                className="mt-4 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Join Community
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Learn From Operators */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Mentorship
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A]">
              Learn From Operators
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Get perspective from experienced startup professionals who have
              agreed to support emerging talent.
            </p>
          </div>
          <Link
            href="/mentors"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
          >
            Explore Mentors
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-52 animate-pulse rounded-xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : mentors.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {mentors.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                isDemo={isDemo}
                showRequestButton={false}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-heading text-base font-semibold text-[#0F172A]">
              Mentor profiles are being onboarded
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Only operators who have explicitly approved their profiles appear
              here.
            </p>
            <Link
              href="/mentors/apply"
              className="mt-4 inline-flex items-center rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Become a Mentor
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
