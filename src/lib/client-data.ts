"use client";

import {
  DEMO_JOBS,
  DEMO_MENTORS,
  DEMO_RESOURCES,
  getDemoAdminData,
} from "./demo-data";
import { getSupabaseBrowserClient } from "./supabase/client";
import {
  DEMO_ADMIN_STORAGE_KEY,
  isDemoAdminAllowed,
  isSupabaseConfigured,
} from "./supabase/config";
import { parseCommaList, parseMultilineList, slugify } from "./utils";
import {
  adminLoginSchema,
  communitySubmissionSchema,
  jobSchema,
  mentorApplicationSchema,
  mentorSchema,
  mentorshipRequestSchema,
  resourceSchema,
  statusUpdateSchemas,
} from "./validation";
import type {
  AdminDashboardData,
  ApplicationStatus,
  CommunitySubmission,
  CommunitySubmissionStatus,
  DataResult,
  Job,
  JobFilters,
  Mentor,
  MentorApplication,
  MentorshipRequest,
  RequestStatus,
  Resource,
  VerificationStatus,
} from "@/types/database";

export interface ClientActionResult {
  success: boolean;
  message: string;
  isDemo?: boolean;
  fieldErrors?: Record<string, string>;
}

export interface AdminSessionStatus {
  isAuthenticated: boolean;
  isDemoSession: boolean;
  email: string | null;
  userId: string | null;
  reason?: string;
}

const DEFAULT_PAGE_SIZE = 12;

function extractFieldErrors(
  issues: Array<{ path: PropertyKey[]; message: string }>
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (key !== undefined && !errors[String(key)]) {
      errors[String(key)] = issue.message;
    }
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Public Reads
// ---------------------------------------------------------------------------
export async function fetchFeaturedJobs(limit = 6): Promise<DataResult<Job[]>> {
  if (!isSupabaseConfigured()) {
    const featured = DEMO_JOBS.filter(
      (job) => job.is_featured && job.verification_status !== "expired"
    ).slice(0, limit);
    return { data: featured, isDemo: true };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .neq("verification_status", "expired")
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      return { data: [], isDemo: false, error: error.message };
    }
    return { data: (data ?? []) as Job[], isDemo: false };
  } catch (err) {
    return {
      data: [],
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load featured jobs",
    };
  }
}

export async function fetchJobs(
  filters: JobFilters = {}
): Promise<
  DataResult<{
    items: Job[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }>
> {
  const page = Math.max(1, Number(filters.page) || 1);
  const pageSize = Math.max(
    1,
    Math.min(48, Number(filters.pageSize) || DEFAULT_PAGE_SIZE)
  );

  if (!isSupabaseConfigured()) {
    let list = [...DEMO_JOBS];

    if (filters.q) {
      const q = filters.q.toLowerCase();
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company_name.toLowerCase().includes(q) ||
          j.category.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q)
      );
    }
    if (filters.category) {
      list = list.filter((j) => j.category === filters.category);
    }
    if (filters.company) {
      list = list.filter((j) => j.company_name === filters.company);
    }
    if (filters.location) {
      const loc = filters.location.toLowerCase();
      list = list.filter((j) => j.location.toLowerCase().includes(loc));
    }
    if (filters.work_mode) {
      list = list.filter((j) => j.work_mode === filters.work_mode);
    }
    if (filters.employment_type) {
      list = list.filter((j) => j.employment_type === filters.employment_type);
    }
    if (filters.experience) {
      list = list.filter((j) =>
        j.experience_required
          .toLowerCase()
          .includes(filters.experience!.toLowerCase())
      );
    }
    if (filters.compensation_only) {
      list = list.filter((j) => Boolean(j.compensation && j.compensation.trim()));
    }

    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      data: {
        items: list.slice(start, start + pageSize),
        total,
        page: safePage,
        pageSize,
        totalPages,
      },
      isDemo: true,
    };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    let query = supabase.from("jobs").select("*", { count: "exact" });

    if (filters.q) {
      const term = filters.q.replace(/[%_,]/g, " ").trim();
      if (term) {
        query = query.or(
          `title.ilike.%${term}%,company_name.ilike.%${term}%,description.ilike.%${term}%,location.ilike.%${term}%`
        );
      }
    }
    if (filters.category) {
      query = query.eq("category", filters.category);
    }
    if (filters.company) {
      query = query.eq("company_name", filters.company);
    }
    if (filters.location) {
      query = query.ilike("location", `%${filters.location.trim()}%`);
    }
    if (filters.work_mode) {
      query = query.eq("work_mode", filters.work_mode);
    }
    if (filters.employment_type) {
      query = query.eq("employment_type", filters.employment_type);
    }
    if (filters.experience) {
      query = query.ilike("experience_required", `%${filters.experience.trim()}%`);
    }
    if (filters.compensation_only) {
      query = query.not("compensation", "is", null).neq("compensation", "");
    }

    const start = (page - 1) * pageSize;
    const { data, error, count } = await query
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .range(start, start + pageSize - 1);

    if (error) {
      return {
        data: { items: [], total: 0, page: 1, pageSize, totalPages: 1 },
        isDemo: false,
        error: error.message,
      };
    }

    const total = count ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    return {
      data: {
        items: (data ?? []) as Job[],
        total,
        page,
        pageSize,
        totalPages,
      },
      isDemo: false,
    };
  } catch (err) {
    return {
      data: { items: [], total: 0, page: 1, pageSize, totalPages: 1 },
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load opportunities",
    };
  }
}

export async function fetchJobFilterOptions(): Promise<{
  companies: string[];
  locations: string[];
}> {
  if (!isSupabaseConfigured()) {
    return {
      companies: Array.from(new Set(DEMO_JOBS.map((j) => j.company_name))).sort(),
      locations: Array.from(new Set(DEMO_JOBS.map((j) => j.location))).sort(),
    };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { data } = await supabase
      .from("jobs")
      .select("company_name, location");
    const rows = (data ?? []) as Array<{ company_name: string; location: string }>;
    return {
      companies: Array.from(new Set(rows.map((r) => r.company_name))).sort(),
      locations: Array.from(new Set(rows.map((r) => r.location))).sort(),
    };
  } catch {
    return { companies: [], locations: [] };
  }
}

export async function fetchJobBySlug(
  slug: string
): Promise<DataResult<Job | null>> {
  if (!isSupabaseConfigured()) {
    const job = DEMO_JOBS.find((j) => j.slug === slug) ?? null;
    return { data: job, isDemo: true };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      return { data: null, isDemo: false, error: error.message };
    }
    return { data: (data as Job) ?? null, isDemo: false };
  } catch (err) {
    return {
      data: null,
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load job details",
    };
  }
}

export async function fetchApprovedMentors(
  limit?: number
): Promise<DataResult<Mentor[]>> {
  if (!isSupabaseConfigured()) {
    const approved = DEMO_MENTORS.filter((m) => m.approval_status === "approved");
    return { data: limit ? approved.slice(0, limit) : approved, isDemo: true };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    let query = supabase
      .from("mentors")
      .select("*")
      .eq("approval_status", "approved")
      .order("created_at", { ascending: false });

    if (limit) {
      query = query.limit(limit);
    }

    const { data, error } = await query;
    if (error) {
      return { data: [], isDemo: false, error: error.message };
    }
    return { data: (data ?? []) as Mentor[], isDemo: false };
  } catch (err) {
    return {
      data: [],
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load mentors",
    };
  }
}

export async function fetchPublishedResources(
  category?: string
): Promise<DataResult<Resource[]>> {
  if (!isSupabaseConfigured()) {
    const published = DEMO_RESOURCES.filter(
      (r) =>
        r.published_status === "published" &&
        (!category || r.category === category)
    );
    return { data: published, isDemo: true };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    let query = supabase
      .from("resources")
      .select("*")
      .eq("published_status", "published")
      .order("created_at", { ascending: false });

    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;
    if (error) {
      return { data: [], isDemo: false, error: error.message };
    }
    return { data: (data ?? []) as Resource[], isDemo: false };
  } catch (err) {
    return {
      data: [],
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load resources",
    };
  }
}

export async function fetchResourceBySlug(
  slug: string
): Promise<DataResult<Resource | null>> {
  if (!isSupabaseConfigured()) {
    const item =
      DEMO_RESOURCES.find(
        (r) => r.slug === slug && r.published_status === "published"
      ) ?? null;
    return { data: item, isDemo: true };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .eq("slug", slug)
      .eq("published_status", "published")
      .maybeSingle();

    if (error) {
      return { data: null, isDemo: false, error: error.message };
    }
    return { data: (data as Resource) ?? null, isDemo: false };
  } catch (err) {
    return {
      data: null,
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load resource",
    };
  }
}

// ---------------------------------------------------------------------------
// Public Form Submissions
// ---------------------------------------------------------------------------
export async function submitMentorApplicationClient(raw: {
  name: string;
  email: string;
  linkedin_url: string;
  designation: string;
  company: string;
  expertise: string;
  experience: string;
  introduction: string;
  why_mentor: string;
}): Promise<ClientActionResult> {
  const parsed = mentorApplicationSchema.safeParse({
    ...raw,
    expertise: parseCommaList(raw.expertise),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please review the highlighted fields and try again.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      isDemo: true,
      message:
        "Demo mode: Your mentor application passed validation. Connect Supabase environment variables in GitHub Actions secrets to persist applications for admin review.",
    };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("mentor_applications").insert({
      ...parsed.data,
      status: "pending",
    });

    if (error) {
      return {
        success: false,
        message: "We could not submit your application right now. Please try again.",
      };
    }

    return {
      success: true,
      message:
        "Thank you for applying to mentor with FounderRoles.in. Our team will review your profile before publishing it.",
    };
  } catch {
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

export async function submitMentorshipRequestClient(raw: {
  mentor_id: string | null;
  mentor_name: string;
  requester_name: string;
  requester_email: string;
  linkedin_url: string;
  current_role: string;
  message: string;
}): Promise<ClientActionResult> {
  const parsed = mentorshipRequestSchema.safeParse({
    ...raw,
    mentor_id: raw.mentor_id?.trim() || null,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please review the highlighted fields and try again.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      isDemo: true,
      message:
        "Demo mode: Your mentorship request passed validation. Connect Supabase to store requests for admin review.",
    };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("mentorship_requests").insert({
      ...parsed.data,
      status: "new",
    });

    if (error) {
      return {
        success: false,
        message: "We could not send your mentorship request. Please try again.",
      };
    }

    return {
      success: true,
      message: `Your mentorship request for ${parsed.data.mentor_name} has been received. We'll review and follow up via email.`,
    };
  } catch {
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

export async function submitCommunityInterestClient(raw: {
  name: string;
  email: string;
  interest: string;
}): Promise<ClientActionResult> {
  const parsed = communitySubmissionSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please review the highlighted fields and try again.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      isDemo: true,
      message:
        "Demo mode: Your community submission passed validation. Connect Supabase to store member requests in the admin dashboard.",
    };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("community_submissions").insert({
      ...parsed.data,
      status: "new",
    });

    if (error) {
      return {
        success: false,
        message: "We could not save your details right now. Please try again.",
      };
    }

    return {
      success: true,
      message:
        "Thanks for sharing your interest. We'll notify you with relevant community updates and discussion group invites.",
    };
  } catch {
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

// ---------------------------------------------------------------------------
// Admin Authentication (Client-side Supabase JWT + admin_users allowlist)
// ---------------------------------------------------------------------------
export async function getAdminSessionClient(): Promise<AdminSessionStatus> {
  if (!isSupabaseConfigured()) {
    if (!isDemoAdminAllowed()) {
      return {
        isAuthenticated: false,
        isDemoSession: false,
        email: null,
        userId: null,
      };
    }
    if (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(DEMO_ADMIN_STORAGE_KEY) === "1"
    ) {
      return {
        isAuthenticated: true,
        isDemoSession: true,
        email: "demo-admin@preview.local",
        userId: "demo-admin",
      };
    }
    return {
      isAuthenticated: false,
      isDemoSession: false,
      email: null,
      userId: null,
    };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        isAuthenticated: false,
        isDemoSession: false,
        email: null,
        userId: null,
      };
    }

    const { data: adminRow, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id, email")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !adminRow) {
      return {
        isAuthenticated: false,
        isDemoSession: false,
        email: user.email ?? null,
        userId: user.id,
        reason: "This account does not have administrator privileges.",
      };
    }

    return {
      isAuthenticated: true,
      isDemoSession: false,
      email: adminRow.email ?? user.email ?? null,
      userId: user.id,
    };
  } catch (err) {
    return {
      isAuthenticated: false,
      isDemoSession: false,
      email: null,
      userId: null,
      reason: err instanceof Error ? err.message : "Authentication error",
    };
  }
}

export async function adminSignInClient(
  email: string,
  password: string
): Promise<ClientActionResult> {
  const parsed = adminLoginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return {
      success: false,
      message: "Enter a valid email and password.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      message:
        "Supabase environment variables are not configured for this build.",
    };
  }

  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (!adminRow) {
    await supabase.auth.signOut();
    return {
      success: false,
      message: "This account is not listed in admin_users and cannot access /admin.",
    };
  }

  return { success: true, message: "Signed in successfully." };
}

export function enterDemoAdminClient(): void {
  if (typeof window !== "undefined" && isDemoAdminAllowed()) {
    window.sessionStorage.setItem(DEMO_ADMIN_STORAGE_KEY, "1");
  }
}

export async function adminSignOutClient(): Promise<void> {
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem(DEMO_ADMIN_STORAGE_KEY);
  }
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
  }
}

// ---------------------------------------------------------------------------
// Admin Data & CRUD (RLS enforces `public.is_admin()`)
// ---------------------------------------------------------------------------
export async function fetchAdminDashboardDataClient(): Promise<
  DataResult<AdminDashboardData>
> {
  if (!isSupabaseConfigured()) {
    return { data: getDemoAdminData(), isDemo: true };
  }

  try {
    const supabase = getSupabaseBrowserClient();
    const [jobsRes, mentorsRes, resourcesRes, appsRes, reqsRes, commRes] =
      await Promise.all([
        supabase.from("jobs").select("*").order("created_at", { ascending: false }),
        supabase
          .from("mentors")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("resources")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("mentor_applications")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("mentorship_requests")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("community_submissions")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

    const firstError =
      jobsRes.error ||
      mentorsRes.error ||
      resourcesRes.error ||
      appsRes.error ||
      reqsRes.error ||
      commRes.error;

    if (firstError) {
      return {
        data: {
          jobs: [],
          mentors: [],
          resources: [],
          mentorApplications: [],
          mentorshipRequests: [],
          communitySubmissions: [],
        },
        isDemo: false,
        error: firstError.message,
      };
    }

    return {
      data: {
        jobs: (jobsRes.data ?? []) as Job[],
        mentors: (mentorsRes.data ?? []) as Mentor[],
        resources: (resourcesRes.data ?? []) as Resource[],
        mentorApplications: (appsRes.data ?? []) as MentorApplication[],
        mentorshipRequests: (reqsRes.data ?? []) as MentorshipRequest[],
        communitySubmissions: (commRes.data ?? []) as CommunitySubmission[],
      },
      isDemo: false,
    };
  } catch (err) {
    return {
      data: {
        jobs: [],
        mentors: [],
        resources: [],
        mentorApplications: [],
        mentorshipRequests: [],
        communitySubmissions: [],
      },
      isDemo: false,
      error: err instanceof Error ? err.message : "Failed to load admin data",
    };
  }
}

export async function saveJobClient(
  jobId: string | null,
  raw: {
    title: string;
    slug?: string;
    company_name: string;
    company_logo?: string;
    category: string;
    location: string;
    work_mode: string;
    employment_type: string;
    experience_required: string;
    compensation?: string;
    description: string;
    responsibilities: string;
    requirements: string;
    application_url: string;
    application_deadline?: string;
    verification_status: string;
    is_featured: boolean;
  }
): Promise<ClientActionResult & { item?: Job }> {
  const computedSlug = raw.slug?.trim()
    ? slugify(raw.slug)
    : slugify(`${raw.title}-${raw.company_name}`);

  const parsed = jobSchema.safeParse({
    ...raw,
    slug: computedSlug,
    responsibilities: parseMultilineList(raw.responsibilities),
    requirements: parseMultilineList(raw.requirements),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the validation errors in the job form.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  const supabase = getSupabaseBrowserClient();
  const lastVerifiedAt =
    parsed.data.verification_status === "verified_active"
      ? new Date().toISOString()
      : undefined;

  if (jobId) {
    const payload = lastVerifiedAt
      ? { ...parsed.data, last_verified_at: lastVerifiedAt }
      : parsed.data;
    const { data, error } = await supabase
      .from("jobs")
      .update(payload)
      .eq("id", jobId)
      .select("*")
      .single();
    if (error) return { success: false, message: error.message };
    return { success: true, message: "Job updated successfully.", item: data as Job };
  }

  const { data, error } = await supabase
    .from("jobs")
    .insert({ ...parsed.data, last_verified_at: lastVerifiedAt ?? null })
    .select("*")
    .single();
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Job published successfully.", item: data as Job };
}

export async function deleteJobClient(jobId: string): Promise<ClientActionResult> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("jobs").delete().eq("id", jobId);
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Job deleted." };
}

export async function updateJobStatusClient(
  jobId: string,
  status: VerificationStatus
): Promise<ClientActionResult> {
  const parsed = statusUpdateSchemas.verification.safeParse(status);
  if (!parsed.success) return { success: false, message: "Invalid status." };

  const updates: Record<string, unknown> = {
    verification_status: parsed.data,
  };
  if (parsed.data === "verified_active") {
    updates.last_verified_at = new Date().toISOString();
  }

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("jobs").update(updates).eq("id", jobId);
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Verification status updated." };
}

export async function toggleJobFeaturedClient(
  jobId: string,
  isFeatured: boolean
): Promise<ClientActionResult> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("jobs")
    .update({ is_featured: isFeatured })
    .eq("id", jobId);
  if (error) return { success: false, message: error.message };
  return {
    success: true,
    message: isFeatured ? "Job featured on homepage." : "Job unfeatured.",
  };
}

export async function saveMentorClient(
  mentorId: string | null,
  raw: {
    name: string;
    designation: string;
    company: string;
    expertise: string;
    biography: string;
    profile_image?: string;
    linkedin_url: string;
    approval_status: string;
  }
): Promise<ClientActionResult & { item?: Mentor }> {
  const parsed = mentorSchema.safeParse({
    ...raw,
    expertise: parseCommaList(raw.expertise),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the validation errors in the mentor form.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  const supabase = getSupabaseBrowserClient();
  if (mentorId) {
    const { data, error } = await supabase
      .from("mentors")
      .update(parsed.data)
      .eq("id", mentorId)
      .select("*")
      .single();
    if (error) return { success: false, message: error.message };
    return { success: true, message: "Mentor profile updated.", item: data as Mentor };
  }

  const { data, error } = await supabase
    .from("mentors")
    .insert(parsed.data)
    .select("*")
    .single();
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Mentor profile added.", item: data as Mentor };
}

export async function deleteMentorClient(
  mentorId: string
): Promise<ClientActionResult> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("mentors").delete().eq("id", mentorId);
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Mentor removed." };
}

export async function saveResourceClient(
  resourceId: string | null,
  raw: {
    title: string;
    slug?: string;
    category: string;
    excerpt: string;
    content: string;
    cover_image?: string;
    published_status: string;
  }
): Promise<ClientActionResult & { item?: Resource }> {
  const parsed = resourceSchema.safeParse({
    ...raw,
    slug: raw.slug?.trim() ? slugify(raw.slug) : slugify(raw.title),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the validation errors in the resource form.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  const supabase = getSupabaseBrowserClient();
  if (resourceId) {
    const { data, error } = await supabase
      .from("resources")
      .update(parsed.data)
      .eq("id", resourceId)
      .select("*")
      .single();
    if (error) return { success: false, message: error.message };
    return { success: true, message: "Article updated.", item: data as Resource };
  }

  const { data, error } = await supabase
    .from("resources")
    .insert(parsed.data)
    .select("*")
    .single();
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Article created.", item: data as Resource };
}

export async function deleteResourceClient(
  resourceId: string
): Promise<ClientActionResult> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("resources").delete().eq("id", resourceId);
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Article deleted." };
}

export async function reviewMentorApplicationClient(
  applicationId: string,
  decision: ApplicationStatus
): Promise<ClientActionResult & { newMentor?: Mentor }> {
  const parsed = statusUpdateSchemas.application.safeParse(decision);
  if (!parsed.success) return { success: false, message: "Invalid decision." };

  const supabase = getSupabaseBrowserClient();
  const { data: app, error: fetchErr } = await supabase
    .from("mentor_applications")
    .select("*")
    .eq("id", applicationId)
    .maybeSingle();

  if (fetchErr || !app) {
    return { success: false, message: "Application not found." };
  }

  const { error: updateErr } = await supabase
    .from("mentor_applications")
    .update({ status: parsed.data })
    .eq("id", applicationId);

  if (updateErr) return { success: false, message: updateErr.message };

  if (parsed.data === "approved") {
    const { data: created, error: insertErr } = await supabase
      .from("mentors")
      .insert({
        name: app.name,
        designation: app.designation,
        company: app.company,
        expertise: app.expertise,
        biography: app.introduction,
        linkedin_url: app.linkedin_url,
        approval_status: "approved",
      })
      .select("*")
      .single();

    if (insertErr) {
      return {
        success: false,
        message: `Status updated, but failed to publish mentor profile: ${insertErr.message}`,
      };
    }
    return {
      success: true,
      message: "Mentor application approved and published.",
      newMentor: created as Mentor,
    };
  }

  return { success: true, message: `Application marked as ${parsed.data}.` };
}

export async function updateMentorshipRequestStatusClient(
  requestId: string,
  status: RequestStatus
): Promise<ClientActionResult> {
  const parsed = statusUpdateSchemas.request.safeParse(status);
  if (!parsed.success) return { success: false, message: "Invalid status." };

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("mentorship_requests")
    .update({ status: parsed.data })
    .eq("id", requestId);
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Request status updated." };
}

export async function updateCommunitySubmissionStatusClient(
  submissionId: string,
  status: CommunitySubmissionStatus
): Promise<ClientActionResult> {
  const parsed = statusUpdateSchemas.community.safeParse(status);
  if (!parsed.success) return { success: false, message: "Invalid status." };

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("community_submissions")
    .update({ status: parsed.data })
    .eq("id", submissionId);
  if (error) return { success: false, message: error.message };
  return { success: true, message: "Submission status updated." };
}
