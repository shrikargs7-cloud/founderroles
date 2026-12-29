import type { MetadataRoute } from "next";
import { DEMO_JOBS, DEMO_RESOURCES } from "@/lib/demo-data";
import { isSupabaseConfigured, SITE_CONFIG } from "@/lib/supabase/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/jobs",
    "/mentors",
    "/mentors/apply",
    "/community",
    "/resources",
    "/about",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}/`,
    lastModified: new Date(),
    changeFrequency:
      path === "" || path === "/jobs"
        ? ("daily" as const)
        : ("weekly" as const),
    priority: path === "" ? 1 : path === "/jobs" ? 0.9 : 0.7,
  }));

  if (isSupabaseConfigured()) {
    return staticRoutes;
  }

  const jobRoutes = DEMO_JOBS.map((j) => ({
    url: `${baseUrl}/jobs/${j.slug}/`,
    lastModified: new Date(j.updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const resourceRoutes = DEMO_RESOURCES.filter(
    (r) => r.published_status === "published"
  ).map((r) => ({
    url: `${baseUrl}/resources/${r.slug}/`,
    lastModified: new Date(r.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...jobRoutes, ...resourceRoutes];
}
