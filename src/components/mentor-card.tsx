"use client";

import { useState } from "react";
import { ExternalLink, MessageSquare } from "lucide-react";
import { MentorshipRequestModal } from "@/components/mentorship-request-modal";
import { getInitials, isSafeHttpUrl } from "@/lib/utils";
import type { Mentor } from "@/types/database";

interface MentorCardProps {
  mentor: Mentor;
  isDemo?: boolean;
  showRequestButton?: boolean;
}

export function MentorCard({
  mentor,
  isDemo = false,
  showRequestButton = true,
}: MentorCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const hasPhoto = isSafeHttpUrl(mentor.profile_image);
  const hasLinkedIn = isSafeHttpUrl(mentor.linkedin_url);

  return (
    <>
      <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563EB]/40">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              {hasPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={mentor.profile_image!}
                  alt={mentor.name}
                  className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover"
                />
              ) : (
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#0F172A] font-heading text-sm font-bold text-[#22D3EE]"
                  aria-hidden="true"
                >
                  {getInitials(mentor.name)}
                </div>
              )}
              <div>
                <h3 className="font-heading text-base font-semibold text-[#0F172A]">
                  {mentor.name}
                </h3>
                <p className="text-sm text-slate-600">{mentor.designation}</p>
                <p className="text-xs font-medium text-[#2563EB]">{mentor.company}</p>
              </div>
            </div>
            {isDemo && (
              <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                Demo
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-600">
            {mentor.biography}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {mentor.expertise.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          {hasLinkedIn ? (
            <a
              href={mentor.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F172A]"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span />
          )}

          {showRequestButton && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Request Mentorship
            </button>
          )}
        </div>
      </article>

      {modalOpen && (
        <MentorshipRequestModal
          mentor={mentor}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
