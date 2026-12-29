import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MentorApplyForm } from "@/components/mentor-apply-form";

export const metadata: Metadata = {
  title: "Become a Mentor",
  description:
    "Apply to mentor students, freshers, and early-career startup operators on FounderRoles.in.",
};

export default function BecomeMentorPage() {
  return (
    <div className="bg-[#F8FAFC] pb-16">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to mentors directory
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Mentor Application
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A]">
            Become a Mentor
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Share your operating experience with ambitious students and
            early-career professionals breaking into India&apos;s startup
            ecosystem. Only approved mentors appear publicly.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-3xl px-4 sm:px-6 lg:px-8">
        <MentorApplyForm />
      </div>
    </div>
  );
}
