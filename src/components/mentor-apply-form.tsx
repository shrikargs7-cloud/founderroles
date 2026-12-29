"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  submitMentorApplicationClient,
  type ClientActionResult,
} from "@/lib/client-data";

export function MentorApplyForm() {
  const [state, setState] = useState<ClientActionResult | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsPending(true);
    const result = await submitMentorApplicationClient({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      linkedin_url: String(formData.get("linkedin_url") ?? ""),
      designation: String(formData.get("designation") ?? ""),
      company: String(formData.get("company") ?? ""),
      expertise: String(formData.get("expertise") ?? ""),
      experience: String(formData.get("experience") ?? ""),
      introduction: String(formData.get("introduction") ?? ""),
      why_mentor: String(formData.get("why_mentor") ?? ""),
    });
    setState(result);
    setIsPending(false);
  };

  if (state?.success) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
          <div>
            <h2 className="font-heading text-xl font-bold">
              Application received
            </h2>
            <p className="mt-2 text-sm leading-6">{state.message}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/mentors"
                className="inline-flex items-center rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Back to Mentors
              </Link>
              <Link
                href="/"
                className="inline-flex items-center rounded-lg border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      {state && !state.success && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mentor-name"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Full name <span className="text-rose-500">*</span>
          </label>
          <input
            id="mentor-name"
            name="name"
            type="text"
            required
            placeholder="e.g., Ananya Verma"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
          {state?.fieldErrors?.name && (
            <p className="mt-1 text-xs text-rose-600">{state.fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mentor-email"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="mentor-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
          {state?.fieldErrors?.email && (
            <p className="mt-1 text-xs text-rose-600">{state.fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="mentor-linkedin"
          className="block text-sm font-medium text-[#0F172A]"
        >
          LinkedIn profile URL <span className="text-rose-500">*</span>
        </label>
        <input
          id="mentor-linkedin"
          name="linkedin_url"
          type="url"
          required
          placeholder="https://www.linkedin.com/in/your-profile"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.linkedin_url && (
          <p className="mt-1 text-xs text-rose-600">
            {state.fieldErrors.linkedin_url}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mentor-designation"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Current designation <span className="text-rose-500">*</span>
          </label>
          <input
            id="mentor-designation"
            name="designation"
            type="text"
            required
            placeholder="e.g., Chief of Staff / Head of Growth"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
          {state?.fieldErrors?.designation && (
            <p className="mt-1 text-xs text-rose-600">
              {state.fieldErrors.designation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="mentor-company"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Company <span className="text-rose-500">*</span>
          </label>
          <input
            id="mentor-company"
            name="company"
            type="text"
            required
            placeholder="Current or most recent company"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
          {state?.fieldErrors?.company && (
            <p className="mt-1 text-xs text-rose-600">
              {state.fieldErrors.company}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="mentor-expertise"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Areas of expertise <span className="text-rose-500">*</span>
        </label>
        <input
          id="mentor-expertise"
          name="expertise"
          type="text"
          required
          placeholder="Comma-separated, e.g., Founder's Office, Growth & GTM, B2B Sales"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.expertise && (
          <p className="mt-1 text-xs text-rose-600">
            {state.fieldErrors.expertise}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="mentor-experience"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Professional experience <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="mentor-experience"
          name="experience"
          rows={3}
          required
          placeholder="Summarize your years of experience, startup stages, and key roles."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.experience && (
          <p className="mt-1 text-xs text-rose-600">
            {state.fieldErrors.experience}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="mentor-intro"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Short introduction <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="mentor-intro"
          name="introduction"
          rows={3}
          required
          placeholder="This will help us introduce your profile to candidates once approved."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.introduction && (
          <p className="mt-1 text-xs text-rose-600">
            {state.fieldErrors.introduction}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="mentor-why"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Why do you want to mentor? <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="mentor-why"
          name="why_mentor"
          rows={3}
          required
          placeholder="What kinds of early-career operators or questions can you help with most?"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.why_mentor && (
          <p className="mt-1 text-xs text-rose-600">
            {state.fieldErrors.why_mentor}
          </p>
        )}
      </div>

      <p className="text-xs leading-5 text-slate-500">
        Submissions are reviewed privately by the FounderRoles team. Your profile
        is never made public unless approved and confirmed by you.
      </p>

      <div className="flex items-center justify-end gap-3 pt-2">
        <Link
          href="/mentors"
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
        >
          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          Submit Mentor Application
        </button>
      </div>
    </form>
  );
}
