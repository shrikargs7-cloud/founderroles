import Link from "next/link";
import { Mail, MessageCircle, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { SITE_CONFIG } from "@/lib/supabase/config";
import { isSafeHttpUrl } from "@/lib/utils";

const PLATFORM_LINKS = [
  { href: "/jobs", label: "Explore Jobs" },
  { href: "/mentors", label: "Mentorship" },
  { href: "/mentors/apply", label: "Become a Mentor" },
  { href: "/community", label: "Community" },
  { href: "/resources", label: "Career Resources" },
  { href: "/about", label: "About Us" },
];

const ROLE_LINKS = [
  { label: "Founder's Office", category: "Founder's Office" },
  { label: "Chief of Staff", category: "Chief of Staff" },
  { label: "Growth & GTM", category: "Growth & GTM" },
  { label: "Strategy & Operations", category: "Strategy & Operations" },
  { label: "Business Development", category: "Business Development" },
  { label: "Founding Generalist", category: "Founding Generalist" },
];

export function Footer() {
  const hasLinkedIn = isSafeHttpUrl(SITE_CONFIG.linkedinUrl);
  const hasInstagram = isSafeHttpUrl(SITE_CONFIG.instagramUrl);
  const hasWhatsApp = isSafeHttpUrl(
    SITE_CONFIG.whatsappChannelUrl || SITE_CONFIG.whatsappGroupUrl
  );
  const whatsappHref =
    SITE_CONFIG.whatsappChannelUrl || SITE_CONFIG.whatsappGroupUrl;

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#94A3B8]">
              {SITE_CONFIG.tagline} Built for ambitious students, freshers, and
              early-career operators entering India&apos;s startup ecosystem.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-slate-300">
              <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="transition-colors hover:text-white"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Career Paths */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Career Paths
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ROLE_LINKS.map((role) => (
                <li key={role.category}>
                  <Link
                    href={`/jobs?category=${encodeURIComponent(role.category)}`}
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {role.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                {hasLinkedIn ? (
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-white"
                  >
                    LinkedIn
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-slate-500">LinkedIn (Coming soon)</span>
                )}
              </li>
              <li>
                {hasInstagram ? (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-white"
                  >
                    Instagram
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-slate-500">Instagram (Coming soon)</span>
                )}
              </li>
              <li>
                {hasWhatsApp ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#22D3EE] transition-colors hover:text-cyan-300"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Community
                  </a>
                ) : (
                  <Link
                    href="/community"
                    className="inline-flex items-center gap-1.5 text-[#22D3EE] transition-colors hover:text-cyan-300"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Community
                  </Link>
                )}
              </li>
            </ul>
            <p className="mt-5 text-xs leading-5 text-slate-500">
              In WhatsApp discussion groups, participant phone numbers may be
              visible to other group members.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} FounderRoles.in. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms and Conditions
            </Link>
            <Link href="/admin" className="transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
