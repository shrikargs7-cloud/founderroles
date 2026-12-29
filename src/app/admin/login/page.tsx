import type { Metadata } from "next";
import { BrandLogo } from "@/components/brand-logo";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#F8FAFC] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="flex justify-center">
            <BrandLogo variant="light" />
          </div>
          <h1 className="mt-5 font-heading text-2xl font-bold text-[#0F172A]">
            FounderRoles Admin Console
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Authorized administrators only. Manage listings, mentors, articles,
            and incoming submissions.
          </p>
        </div>

        <AdminLoginForm />
      </div>
    </div>
  );
}
