import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms governing use of FounderRoles.in.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F8FAFC] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Legal
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#0F172A]">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Effective date: December 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-slate-700">
            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                1. Platform Scope
              </h2>
              <p className="mt-2">
                FounderRoles.in is a startup career discovery and community
                platform. We curate links to publicly available startup roles and
                redirect candidates directly to employer application pages. We
                are not an employer, staffing agency, or hiring decision-maker.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                2. Listing Verification
              </h2>
              <p className="mt-2">
                While we aim to keep listings accurate and indicate a last-checked
                date alongside verification statuses, roles may close or change
                without notice. Candidates should always confirm role details on
                the employer&apos;s official application page.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                3. Mentorship &amp; Community Conduct
              </h2>
              <p className="mt-2">
                Members participating in mentorship requests or community
                channels must communicate respectfully and refrain from spam,
                harassment, or unauthorized solicitation. FounderRoles reserves
                the right to remove profiles or members that violate community
                guidelines.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                4. Contact
              </h2>
              <p className="mt-2">
                For questions regarding these terms or to report an expired or
                inaccurate listing, contact{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-medium text-[#2563EB] underline"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
