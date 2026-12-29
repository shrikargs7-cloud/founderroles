"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import {
  submitMentorshipRequestClient,
  type ClientActionResult,
} from "@/lib/client-data";
import type { Mentor } from "@/types/database";

interface MentorshipRequestModalProps {
  mentor: Mentor;
  onClose: () => void;
}

export function MentorshipRequestModal({
  mentor,
  onClose,
}: MentorshipRequestModalProps) {
  const [state, setState] = useState<ClientActionResult | null>(null);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsPending(true);
    const result = await submitMentorshipRequestClient({
      mentor_id: mentor.id,
      mentor_name: mentor.name,
      requester_name: String(formData.get("requester_name") ?? ""),
      requester_email: String(formData.get("requester_email") ?? ""),
      linkedin_url: String(formData.get("linkedin_url") ?? ""),
      current_role: String(formData.get("current_role") ?? ""),
      message: String(formData.get("message") ?? ""),
    });
    setState(result);
    setIsPending(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mentorship-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Request Mentorship
            </p>
            <h2
              id="mentorship-modal-title"
              className="mt-1 font-heading text-xl font-bold text-[#0F172A]"
            >
              {mentor.name}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              {mentor.designation} · {mentor.company}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {state?.success ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h3 className="font-heading text-base font-semibold">
                  Request submitted
                </h3>
                <p className="mt-1 text-sm leading-6">{state.message}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {state && !state.success && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800">
                {state.message}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="req-name"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  Full name
                </label>
                <input
                  id="req-name"
                  name="requester_name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                />
                {state?.fieldErrors?.requester_name && (
                  <p className="mt-1 text-xs text-rose-600">
                    {state.fieldErrors.requester_name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="req-email"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  Email
                </label>
                <input
                  id="req-email"
                  name="requester_email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                />
                {state?.fieldErrors?.requester_email && (
                  <p className="mt-1 text-xs text-rose-600">
                    {state.fieldErrors.requester_email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="req-linkedin"
                className="block text-sm font-medium text-[#0F172A]"
              >
                LinkedIn profile URL
              </label>
              <input
                id="req-linkedin"
                name="linkedin_url"
                type="url"
                required
                placeholder="https://www.linkedin.com/in/your-profile"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              {state?.fieldErrors?.linkedin_url && (
                <p className="mt-1 text-xs text-rose-600">
                  {state.fieldErrors.linkedin_url}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="req-role"
                className="block text-sm font-medium text-[#0F172A]"
              >
                Current role or degree
              </label>
              <input
                id="req-role"
                name="current_role"
                type="text"
                required
                placeholder="e.g., Final-year B.Tech / Analyst at ..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              {state?.fieldErrors?.current_role && (
                <p className="mt-1 text-xs text-rose-600">
                  {state.fieldErrors.current_role}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="req-message"
                className="block text-sm font-medium text-[#0F172A]"
              >
                What would you like guidance on?
              </label>
              <textarea
                id="req-message"
                name="message"
                rows={4}
                required
                placeholder="Share a concise note about the roles you're targeting and your specific question."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              {state?.fieldErrors?.message && (
                <p className="mt-1 text-xs text-rose-600">
                  {state.fieldErrors.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
              >
                {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
