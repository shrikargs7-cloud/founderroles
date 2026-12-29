import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { HomeDynamicSections } from "@/components/home-dynamic-sections";
import { CATEGORY_META, type CategoryMeta } from "@/types/database";

function CategoryIcon({ name }: { name: CategoryMeta["iconName"] }) {
  const cls = "h-5 w-5 text-[#2563EB]";
  switch (name) {
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "shield":
      return <Shield className={cls} aria-hidden="true" />;
    case "trending-up":
      return <TrendingUp className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

const VALUE_PROPOSITIONS = [
  {
    icon: Compass,
    title: "Discover niche startup opportunities",
    description:
      "Find Founder's Office, Chief of Staff, Growth, and Strategy roles that rarely surface on traditional campus portals.",
  },
  {
    icon: BookOpen,
    title: "Understand unconventional career paths",
    description:
      "Read grounded guides explaining what operators actually own, how teams hire, and what skills compound early.",
  },
  {
    icon: Users,
    title: "Learn directly from experienced operators",
    description:
      "Connect with vetted professionals already building inside India's startup ecosystem who opted in to mentor.",
  },
  {
    icon: CheckCircle2,
    title: "Grow with an ambitious operator community",
    description:
      "Join peers targeting high-ownership startup roles across Bengaluru, Mumbai, Delhi NCR, Hyderabad, and remote teams.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Section 2: Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#0F172A] text-white fr-hero-grid">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-300">
                <span
                  className="h-2 w-2 rounded-full bg-[#22D3EE]"
                  aria-hidden="true"
                />
                Startup Career Discovery &amp; Operator Community · India
              </div>

              <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your entry into the startup ecosystem.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Discover startup opportunities, learn from experienced operators
                and build your career in Founder&apos;s Office, Growth, Strategy
                and beyond.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Explore Opportunities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/community"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800"
                >
                  Join Community
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                  0–3 years focus
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                  Direct employer application links
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                  Transparent verification status
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="font-heading text-sm font-semibold text-white">
                      Operator Track Index
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Roles curated for early-career builders
                    </p>
                  </div>
                  <span className="rounded-md border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-1 text-[11px] font-medium text-[#22D3EE]">
                    MVP v1.0
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-slate-800/80">
                  {CATEGORY_META.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                        className="group flex items-center justify-between py-3 text-sm transition-colors hover:text-[#22D3EE]"
                      >
                        <span className="font-medium text-slate-200 group-hover:text-white">
                          {cat.name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8] group-hover:text-[#22D3EE]">
                          Browse
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-xl border border-slate-800 bg-[#0F172A] px-4 py-3 text-xs leading-5 text-[#94A3B8]">
                  Every listing includes a clear verification state—{" "}
                  <span className="font-medium text-emerald-400">
                    Verified Active
                  </span>
                  ,{" "}
                  <span className="font-medium text-amber-400">
                    Closing Soon
                  </span>
                  ,{" "}
                  <span className="font-medium text-slate-300">Unverified</span>
                  , or <span className="font-medium text-rose-400">Expired</span>
                  —with last-checked dates.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Explore Career Paths */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Career Paths
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A]">
              Explore Career Paths
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Targeted tracks for generalist, strategic, and business-facing
              startup roles where early-career professionals gain high ownership.
            </p>
          </div>
          <Link
            href="/jobs"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-blue-700"
          >
            Browse all roles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_META.map((cat) => (
            <Link
              key={cat.slug}
              href={`/jobs?category=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563EB]/50"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                  <CategoryIcon name={cat.iconName} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {cat.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                Explore opportunities
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Sections 4 & 5: Featured Opportunities & Learn From Operators */}
      <HomeDynamicSections />

      {/* Section 6: Why FounderRoles? */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Why FounderRoles?
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A]">
              Built for credibility, clarity, and early-stage momentum.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPOSITIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#22D3EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Community CTA */}
      <section className="bg-[#0F172A] text-white fr-hero-grid">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            You don&apos;t have to figure out your startup career alone.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Connect with aspiring operators, discover opportunities and learn
            from people already building startups.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/community"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Join the FounderRoles Community
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-400 hover:text-white"
            >
              Explore Career Guides
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
