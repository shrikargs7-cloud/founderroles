import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { formatDate, isSafeHttpUrl } from "@/lib/utils";
import type { Resource } from "@/types/database";

interface ResourceCardProps {
  resource: Resource;
  isDemo?: boolean;
}

export function ResourceCard({ resource, isDemo = false }: ResourceCardProps) {
  const hasCover = isSafeHttpUrl(resource.cover_image);
  const detailHref = isDemo
    ? `/resources/${resource.slug}`
    : `/resources/view?slug=${encodeURIComponent(resource.slug)}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#2563EB]/40">
      {hasCover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resource.cover_image!}
          alt={resource.title}
          className="h-44 w-full border-b border-slate-200 object-cover"
        />
      ) : (
        <div className="flex h-28 items-end border-b border-slate-200 bg-[#0F172A] p-5 fr-hero-grid">
          <span className="inline-block rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-[#22D3EE]">
            {resource.category}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            {hasCover && (
              <span className="text-xs font-semibold text-[#2563EB]">
                {resource.category}
              </span>
            )}
            {isDemo && (
              <span className="ml-auto rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                Demo
              </span>
            )}
          </div>

          <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
            <Link href={detailHref} className="hover:underline">
              {resource.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-6 text-slate-600">
            {resource.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(resource.created_at) ?? "Recently published"}
          </span>
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] transition-colors hover:text-blue-700"
          >
            Read More
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
