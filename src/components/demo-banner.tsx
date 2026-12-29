import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div
      role="status"
      className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-900"
    >
      <span className="inline-flex items-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
        <span>
          <strong>Demo Data Mode:</strong> Displaying labeled sample listings for
          local development. Connect Supabase environment variables to serve live
          verified listings.
        </span>
      </span>
    </div>
  );
}
