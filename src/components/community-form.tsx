"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  submitCommunityInterestClient,
  type ClientActionResult,
} from "@/lib/client-data";

export function CommunityForm() {
  const [state, setState] = useState<ClientActionResult | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsPending(true);
    const result = await submitCommunityInterestClient({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      interest: String(formData.get("interest") ?? ""),
    });
    setState(result);
    setIsPending(false);
  };

  if (state?.success) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <h3 className="font-heading text-base font-semibold">
              You&apos;re on the list
            </h3>
            <p className="mt-1 text-sm leading-6">{state.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {state && !state.success && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800">
          {state.message}
        </div>
      )}

      <div>
        <label
          htmlFor="comm-name"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Full name
        </label>
        <input
          id="comm-name"
          name="name"
          type="text"
          required
          placeholder="Your full name"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.name && (
          <p className="mt-1 text-xs text-rose-600">{state.fieldErrors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="comm-email"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Email address
        </label>
        <input
          id="comm-email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.email && (
          <p className="mt-1 text-xs text-rose-600">{state.fieldErrors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="comm-interest"
          className="block text-sm font-medium text-[#0F172A]"
        >
          What roles or topics interest you most?
        </label>
        <textarea
          id="comm-interest"
          name="interest"
          rows={3}
          required
          placeholder="e.g., Final-year student targeting Founder's Office & Growth roles in Bengaluru."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
        />
        {state?.fieldErrors?.interest && (
          <p className="mt-1 text-xs text-rose-600">
            {state.fieldErrors.interest}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
      >
        {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        Request Community Invite
      </button>
    </form>
  );
}
