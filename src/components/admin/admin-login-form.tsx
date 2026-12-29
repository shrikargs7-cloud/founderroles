"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import {
  adminSignInClient,
  enterDemoAdminClient,
  type ClientActionResult,
} from "@/lib/client-data";
import { isDemoAdminAllowed, isSupabaseConfigured } from "@/lib/supabase/config";

export function AdminLoginForm() {
  const router = useRouter();
  const supabaseConfigured = isSupabaseConfigured();
  const allowDemo = isDemoAdminAllowed();

  const [state, setState] = useState<ClientActionResult | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsPending(true);
    const res = await adminSignInClient(
      String(formData.get("email") ?? ""),
      String(formData.get("password") ?? "")
    );
    setState(res);
    setIsPending(false);
    if (res.success) {
      router.replace("/admin");
    }
  };

  const handleDemoEnter = () => {
    enterDemoAdminClient();
    router.replace("/admin");
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
          <Lock className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
          Administrator Sign In
        </div>

        {state && !state.success && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800">
            {state.message}
          </div>
        )}

        <div>
          <label
            htmlFor="admin-email"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Admin email
          </label>
          <input
            id="admin-email"
            name="email"
            type="email"
            required
            disabled={!supabaseConfigured}
            placeholder="admin@founderroles.in"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none disabled:bg-slate-100 disabled:text-slate-500"
          />
          {state?.fieldErrors?.email && (
            <p className="mt-1 text-xs text-rose-600">
              {state.fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Password
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            required
            disabled={!supabaseConfigured}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none disabled:bg-slate-100 disabled:text-slate-500"
          />
          {state?.fieldErrors?.password && (
            <p className="mt-1 text-xs text-rose-600">
              {state.fieldErrors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending || !supabaseConfigured}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          Sign In
        </button>
      </form>

      {!supabaseConfigured && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
          <p className="font-semibold">Supabase not yet connected</p>
          <p className="mt-1 text-xs leading-5">
            Add{" "}
            <code className="rounded bg-amber-100 px-1">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-amber-100 px-1">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            as GitHub Actions repository secrets (or in{" "}
            <code className="rounded bg-amber-100 px-1">.env.local</code>), run{" "}
            <code className="rounded bg-amber-100 px-1">
              supabase/migrations/001_initial_schema.sql
            </code>
            , and add your Auth user ID to{" "}
            <code className="rounded bg-amber-100 px-1">
              public.admin_users
            </code>
            .
          </p>
          {allowDemo && (
            <div className="mt-4">
              <button
                type="button"
                onClick={handleDemoEnter}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Open Demo Admin Preview
              </button>
              <p className="mt-2 text-center text-[11px] text-amber-800">
                Changes in demo preview stay in browser state and are not
                persisted. Automatically disabled once Supabase is connected.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
