import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="max-w-md text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#2563EB]">
          404
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-[#0F172A]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          The page or opportunity you&apos;re looking for may have moved or is no
          longer available.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Go Home
          </Link>
          <Link
            href="/jobs"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
          >
            Explore Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}
