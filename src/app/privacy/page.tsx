import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FounderRoles.in handles submitted information and privacy.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F8FAFC] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Legal
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#0F172A]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Effective date: December 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-slate-700">
            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                FounderRoles.in collects only the information you voluntarily
                submit through our forms, such as your name, email address,
                LinkedIn profile URL, current role, and message when applying to
                become a mentor, requesting mentorship, or expressing interest in
                the community.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                2. How We Use Information
              </h2>
              <p className="mt-2">
                Submitted information is used solely to review mentor
                applications, coordinate mentorship requests, respond to
                community interest submissions, and improve the platform. We do
                not sell your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                3. External Job Links &amp; WhatsApp Groups
              </h2>
              <p className="mt-2">
                Clicking &ldquo;Apply on Company Website&rdquo; redirects you to
                the respective employer&apos;s website, which operates under its
                own privacy policy. If you choose to join a FounderRoles WhatsApp
                discussion group, please note that WhatsApp may display your
                phone number to other group participants.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                4. Data Removal &amp; Contact
              </h2>
              <p className="mt-2">
                You may request updates or deletion of any information you
                submitted by emailing{" "}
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
