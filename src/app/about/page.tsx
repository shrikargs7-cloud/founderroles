import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn why FounderRoles.in exists to help ambitious students, freshers, and early-career professionals enter India's startup ecosystem.",
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Credibility over volume",
    description:
      "We do not scrape spammy listings, invent compensation ranges, or mark roles verified until checked directly against the employer's page.",
  },
  {
    icon: Compass,
    title: "Focused on operator tracks",
    description:
      "Traditional portals bury Founder's Office, Chief of Staff, Growth, and Generalist roles under generic filters. We put them front and center.",
  },
  {
    icon: Users,
    title: "People and context matter",
    description:
      "Job links alone are rarely enough. Understanding what early-stage operators do and learning from people in those seats bridges the gap.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F8FAFC] pb-16">
      <section className="border-b border-slate-800 bg-[#0F172A] text-white fr-hero-grid">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            About FounderRoles.in
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Your entry into the startup ecosystem.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">
            FounderRoles.in is a specialized startup career discovery and
            community platform built for ambitious students, freshers, and
            early-career professionals (0–3 years) across India.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-12 max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Why we built FounderRoles
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
            Some of the highest-learning early-career roles in India&apos;s
            startup ecosystem—Founder&apos;s Office, Chief of Staff, Growth &amp;
            GTM, Strategy &amp; Operations, Business Development, and Founding
            Generalist positions—are rarely visible through traditional campus
            placement cells or broad job aggregators.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
            FounderRoles brings these roles into one credible, structured
            directory, pairs them with direct employer application links and
            clear verification statuses, and connects aspiring talent with
            practical guides, vetted mentors, and a focused operator community.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Our operating standards
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Who FounderRoles serves
          </h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-2">
            {[
              "Students exploring startup operator paths before graduation",
              "Freshers seeking high-ownership generalist opportunities",
              "Early-career professionals (0–3 yrs) pivoting into startups",
              "Experienced operators willing to mentor emerging talent",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Explore Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/community"
              className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              Join Community
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
