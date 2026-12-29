import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MentorsDirectoryClient } from "@/components/mentors-directory-client";

export const metadata: Metadata = {
  title: "Mentors & Operators",
  description:
    "Connect with experienced startup operators mentoring emerging talent across Founder's Office, Growth, Strategy, and Operations.",
};

export default function MentorsPage() {
  return (
    <div className="bg-[#F8FAFC] pb-16">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Operator Mentorship
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Learn From Experienced Operators
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Browse startup professionals who have opted in to guide students,
              freshers, and early-career builders. Only approved mentors are
              displayed publicly.
            </p>
          </div>
          <Link
            href="/mentors/apply"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Become a Mentor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <MentorsDirectoryClient />
    </div>
  );
}
