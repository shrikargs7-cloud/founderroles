"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { MentorCard } from "@/components/mentor-card";
import { fetchApprovedMentors } from "@/lib/client-data";
import { DEMO_MENTORS } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Mentor } from "@/types/database";

const INITIAL_DEMO_MENTORS = DEMO_MENTORS.filter(
  (m) => m.approval_status === "approved"
);

export function MentorsDirectoryClient() {
  const configured = isSupabaseConfigured();
  const [mentors, setMentors] = useState<Mentor[]>(
    configured ? [] : INITIAL_DEMO_MENTORS
  );
  const [isDemo, setIsDemo] = useState(!configured);
  const [loading, setLoading] = useState(configured);

  useEffect(() => {
    if (!configured) return;
    let cancelled = false;
    fetchApprovedMentors().then((res) => {
      if (cancelled) return;
      setMentors(res.data);
      setIsDemo(res.isDemo);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [configured]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          <strong className="text-[#0F172A]">{mentors.length}</strong>{" "}
          {mentors.length === 1 ? "approved mentor" : "approved mentors"}
        </p>
        {isDemo && (
          <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
            Showing labeled demo mentor profiles
          </span>
        )}
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-56 animate-pulse rounded-xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : mentors.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} isDemo={isDemo} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Users className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-4 font-heading text-lg font-semibold text-[#0F172A]">
            No approved mentors published yet
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
            Are you an experienced startup operator willing to share context with
            early-career talent? Apply to join our mentor directory.
          </p>
          <Link
            href="/mentors/apply"
            className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Apply as a Mentor
          </Link>
        </div>
      )}

      <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0F172A]">
              Building inside a startup and want to give back?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Submit your profile for review. We keep mentorship lightweight in
              MVP—no mandatory scheduling commitments or paid platforms.
            </p>
          </div>
          <Link
            href="/mentors/apply"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
          >
            Become a Mentor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
