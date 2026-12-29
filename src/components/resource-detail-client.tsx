"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { fetchResourceBySlug } from "@/lib/client-data";
import { DEMO_RESOURCES } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate, isSafeHttpUrl } from "@/lib/utils";
import type { Resource } from "@/types/database";

function ArticleContent({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/).filter((b) => b.trim().length > 0);

  return (
    <div className="space-y-5 text-[15px] leading-7 text-slate-700 sm:text-base sm:leading-8">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="pt-3 font-heading text-xl font-semibold text-[#0F172A]"
            >
              {trimmed.slice(4)}
            </h3>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="pt-4 font-heading text-2xl font-bold text-[#0F172A]"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }

        const lines = trimmed.split("\n").map((l) => l.trim());
        const isBulletList = lines.every(
          (l) => l.startsWith("- ") || l.startsWith("* ")
        );
        if (isBulletList) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6 text-slate-700">
              {lines.map((line, i) => (
                <li key={i}>{line.slice(2)}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

export function ResourceDetailClient({ slug: propSlug }: { slug?: string }) {
  const searchParams = useSearchParams();
  const slug = propSlug ?? searchParams.get("slug") ?? "";
  const configured = isSupabaseConfigured();

  const initialDemo = !configured
    ? DEMO_RESOURCES.find(
        (r) => r.slug === slug && r.published_status === "published"
      ) ?? null
    : null;

  const [result, setResult] = useState<{
    slug: string;
    resource: Resource | null;
    isDemo: boolean;
  } | null>(
    !configured ? { slug, resource: initialDemo, isDemo: true } : null
  );

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    fetchResourceBySlug(slug).then((res) => {
      if (cancelled) return;
      setResult({ slug, resource: res.data, isDemo: res.isDemo });
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const loading = Boolean(slug) && (!result || result.slug !== slug);
  const resource = result && result.slug === slug ? result.resource : null;
  const isDemo = result ? result.isDemo : !configured;

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <h1 className="font-heading text-2xl font-bold text-[#0F172A]">
            Article not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This resource may have been unpublished or moved.
          </p>
          <Link
            href="/resources"
            className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Resources
          </Link>
        </div>
      </div>
    );
  }

  const hasCover = isSafeHttpUrl(resource.cover_image);

  return (
    <article className="bg-[#F8FAFC] pb-16">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to career resources
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#2563EB]">
              {resource.category}
            </span>
            {isDemo && (
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-amber-900">
                Demo Article
              </span>
            )}
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
            {resource.title}
          </h1>

          <p className="mt-4 text-base leading-7 text-slate-600">
            {resource.excerpt}
          </p>

          <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Published {formatDate(resource.created_at) ?? "recently"}
          </div>
        </div>
      </header>

      <div className="mx-auto mt-8 max-w-3xl px-4 sm:px-6 lg:px-8">
        {hasCover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resource.cover_image!}
            alt={resource.title}
            className="mb-8 max-h-96 w-full rounded-xl border border-slate-200 object-cover"
          />
        )}

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <ArticleContent content={resource.content} />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-lg font-bold">
              Ready to explore real startup roles?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Browse curated Founder&apos;s Office, Growth, and Strategy openings.
            </p>
          </div>
          <Link
            href="/jobs"
            className="inline-flex shrink-0 items-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Explore Jobs
          </Link>
        </div>
      </div>
    </article>
  );
}
