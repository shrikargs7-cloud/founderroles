export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) return false;
  if (
    url.includes("your-project-ref") ||
    anonKey.includes("your-supabase-anon-key")
  ) {
    return false;
  }

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const SITE_CONFIG = {
  name: "FounderRoles.in",
  tagline: "Your entry into the startup ecosystem.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://founderroles.in",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@founderroles.in",
  whatsappChannelUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL?.trim() || "",
  whatsappGroupUrl: process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL?.trim() || "",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "",
};

export const DEMO_ADMIN_STORAGE_KEY = "fr_demo_admin_session";

/**
 * Demo admin preview is enabled ONLY when Supabase credentials are not configured.
 * The moment Supabase env vars are provided at build time, real Supabase Auth + RLS
 * (`public.admin_users`) is strictly required.
 */
export function isDemoAdminAllowed(): boolean {
  return !isSupabaseConfigured();
}
