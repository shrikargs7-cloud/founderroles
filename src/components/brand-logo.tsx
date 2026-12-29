import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  href?: string;
}

/**
 * Approved FounderRoles FR monogram + wordmark slot.
 * Replace the inline SVG mark with the supplied official FR logo SVG/PNG
 * (preserving aspect ratio) inside `/public/brand/` when brand files are provided.
 */
export function BrandLogo({
  variant = "light",
  className,
  href = "/",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-heading text-sm font-bold tracking-tight",
          isDark
            ? "border-slate-700 bg-slate-900 text-white"
            : "border-[#0F172A] bg-[#0F172A] text-white"
        )}
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
        >
          <path
            d="M4 5H11V7.6H6.9V11H10.4V13.5H6.9V19H4V5Z"
            fill="#FFFFFF"
          />
          <path
            d="M12.6 5H17.4C19.6 5 21 6.3 21 8.4C21 9.9 20.2 11.1 18.8 11.6L21.3 19H18.1L16 12.2H15.4V19H12.6V5ZM15.4 7.5V9.9H17C17.8 9.9 18.3 9.4 18.3 8.7C18.3 8 17.8 7.5 17 7.5H15.4Z"
            fill="#22D3EE"
          />
        </svg>
      </span>
      <span
        className={cn(
          "font-heading text-[18px] font-bold tracking-tight",
          isDark ? "text-white" : "text-[#0F172A]"
        )}
      >
        FounderRoles
        <span className={isDark ? "text-[#22D3EE]" : "text-[#2563EB]"}>.in</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-[#2563EB]"
      aria-label="FounderRoles.in home"
    >
      {content}
    </Link>
  );
}
