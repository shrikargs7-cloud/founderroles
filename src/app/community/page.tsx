import type { Metadata } from "next";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { CommunityForm } from "@/components/community-form";
import { SITE_CONFIG } from "@/lib/supabase/config";
import { isSafeHttpUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Find your people and build your startup career with the FounderRoles.in WhatsApp community.",
};

const WHO_SHOULD_JOIN = [
  "Final-year students and recent graduates targeting non-engineering startup roles.",
  "Early-career professionals (0–3 years) moving from consulting, corporate, or operations into startups.",
  "Aspiring Founder's Office associates, Growth experimenters, and generalist builders.",
  "Experienced operators interested in sharing insights or mentoring emerging talent.",
];

const WHAT_TO_EXPECT = [
  "Curated alerts for verified Founder's Office, Chief of Staff, Growth, and Strategy roles.",
  "Breakdowns of real startup career paths, interview prep, and proof-of-work examples.",
  "Peer conversations without spam, affiliate promotions, or generic motivational noise.",
  "Updates as new operator mentors and career guides go live on FounderRoles.in.",
];

const GUIDELINES = [
  "Keep discussions respectful, constructive, and focused on startup careers and execution.",
  "Zero unsolicited DMs, cold spam, or promotional blasts inside the discussion group.",
  "Verify opportunity links independently and report expired or suspicious listings to admins.",
  "Share honest context—avoid unverified rumors, fabricated salaries, or confidential employer data.",
];

export default function CommunityPage() {
  const hasChannel = isSafeHttpUrl(SITE_CONFIG.whatsappChannelUrl);
  const hasGroup = isSafeHttpUrl(SITE_CONFIG.whatsappGroupUrl);

  return (
    <div className="bg-[#F8FAFC] pb-16">
      {/* Dark Hero */}
      <section className="border-b border-slate-800 bg-[#0F172A] text-white fr-hero-grid">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-[#22D3EE]">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp Community
          </div>
          <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Find your people. Build your startup career.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            The FounderRoles community brings together ambitious students,
            freshers, and early-career operators navigating high-ownership roles
            across India&apos;s startup ecosystem.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {hasChannel ? (
              <a
                href={SITE_CONFIG.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Join WhatsApp Channel
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-slate-200">
                <MessageCircle className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                WhatsApp Channel (Link coming soon)
              </span>
            )}

            {hasGroup ? (
              <a
                href={SITE_CONFIG.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-500 bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-300"
              >
                Join Discussion Group
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-medium text-[#94A3B8]">
                Discussion Group (Opening soon)
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Privacy Disclosure */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold">WhatsApp Privacy Disclosure</p>
            <p className="mt-1">
              While phone numbers are hidden from general followers in a{" "}
              <strong>WhatsApp Channel</strong>, please note that your{" "}
              <strong>
                phone number may be visible to other participants inside a
                WhatsApp discussion group
              </strong>
              . Join the discussion group only if you are comfortable with this
              WhatsApp platform visibility.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left details */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                What this community is about
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">
                Entering startups through Founder&apos;s Office, Growth, or
                Strategy roles often relies on context and timing rather than
                standard placement portals. Our WhatsApp-first community gives
                you a clean, focused feed of verified openings and peer operator
                discussions without clutter.
              </p>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                  Who should join
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {WHO_SHOULD_JOIN.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                What members can expect
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {WHAT_TO_EXPECT.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0F172A]" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                  Community guidelines
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {GUIDELINES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Form */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Stay Connected
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-[#0F172A]">
                Request an Invite
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                Share your interest below to receive community updates and the
                WhatsApp discussion group link when seats open.
              </p>
              <div className="mt-5">
                <CommunityForm />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
