export const JOB_CATEGORIES = [
  "Founder's Office",
  "Chief of Staff",
  "Growth & GTM",
  "Strategy & Operations",
  "Business Development",
  "Founding Generalist",
] as const;

export type JobCategory = (typeof JOB_CATEGORIES)[number];

export const WORK_MODES = ["Remote", "Hybrid", "On-site"] as const;
export type WorkMode = (typeof WORK_MODES)[number];

export const EMPLOYMENT_TYPES = ["Full-time", "Internship"] as const;
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

export const EXPERIENCE_LEVELS = [
  "Fresher / 0 years",
  "0–1 years",
  "1–2 years",
  "2–3 years",
] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const VERIFICATION_STATUSES = [
  "verified_active",
  "closing_soon",
  "unverified",
  "expired",
] as const;
export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const MENTOR_APPROVAL_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "inactive",
] as const;
export type MentorApprovalStatus = (typeof MENTOR_APPROVAL_STATUSES)[number];

export const APPLICATION_STATUSES = ["pending", "approved", "rejected"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const REQUEST_STATUSES = ["new", "reviewed", "connected", "archived"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const COMMUNITY_SUBMISSION_STATUSES = [
  "new",
  "reviewed",
  "invited",
  "archived",
] as const;
export type CommunitySubmissionStatus =
  (typeof COMMUNITY_SUBMISSION_STATUSES)[number];

export const PUBLISHED_STATUSES = ["draft", "published"] as const;
export type PublishedStatus = (typeof PUBLISHED_STATUSES)[number];

export const RESOURCE_CATEGORIES = [
  "Understanding Founder's Office",
  "How to enter startup Growth roles",
  "Strategy and Operations career guides",
  "Startup interview preparation",
  "Skills required in early-stage startups",
  "Experiences and insights from startup operators",
] as const;
export type ResourceCategory = (typeof RESOURCE_CATEGORIES)[number];

export interface Job {
  id: string;
  title: string;
  slug: string;
  company_name: string;
  company_logo: string | null;
  category: JobCategory;
  location: string;
  work_mode: WorkMode;
  employment_type: EmploymentType;
  experience_required: string;
  compensation: string | null;
  description: string;
  responsibilities: string[];
  requirements: string[];
  application_url: string;
  application_deadline: string | null;
  verification_status: VerificationStatus;
  last_verified_at: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Mentor {
  id: string;
  name: string;
  designation: string;
  company: string;
  expertise: string[];
  biography: string;
  profile_image: string | null;
  linkedin_url: string;
  approval_status: MentorApprovalStatus;
  created_at: string;
}

export interface MentorApplication {
  id: string;
  name: string;
  email: string;
  linkedin_url: string;
  designation: string;
  company: string;
  expertise: string[];
  experience: string;
  introduction: string;
  why_mentor: string;
  status: ApplicationStatus;
  created_at: string;
}

export interface MentorshipRequest {
  id: string;
  mentor_id: string | null;
  mentor_name: string;
  requester_name: string;
  requester_email: string;
  linkedin_url: string;
  current_role: string;
  message: string;
  status: RequestStatus;
  created_at: string;
}

export interface Resource {
  id: string;
  title: string;
  slug: string;
  category: ResourceCategory;
  excerpt: string;
  content: string;
  cover_image: string | null;
  published_status: PublishedStatus;
  created_at: string;
}

export interface CommunitySubmission {
  id: string;
  name: string;
  email: string;
  interest: string;
  status: CommunitySubmissionStatus;
  created_at: string;
}

export interface JobFilters {
  q?: string;
  category?: string;
  company?: string;
  location?: string;
  work_mode?: string;
  employment_type?: string;
  experience?: string;
  compensation_only?: boolean;
  page?: number;
  pageSize?: number;
}

export interface DataResult<T> {
  data: T;
  isDemo: boolean;
  error?: string;
}

export interface CategoryMeta {
  name: JobCategory;
  slug: string;
  description: string;
  iconName:
    | "compass"
    | "shield"
    | "trending-up"
    | "layers"
    | "briefcase"
    | "sparkles";
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    name: "Founder's Office",
    slug: "founders-office",
    description:
      "Work directly with founders on cross-functional execution, investor updates, and high-priority 0-to-1 problems.",
    iconName: "compass",
  },
  {
    name: "Chief of Staff",
    slug: "chief-of-staff",
    description:
      "Drive operating cadence, leadership alignment, strategic initiatives, and team scaling alongside the CEO.",
    iconName: "shield",
  },
  {
    name: "Growth & GTM",
    slug: "growth-gtm",
    description:
      "Own acquisition experiments, outbound pipelines, distribution channels, and go-to-market launches.",
    iconName: "trending-up",
  },
  {
    name: "Strategy & Operations",
    slug: "strategy-operations",
    description:
      "Solve operational bottlenecks, build unit-economics models, and turn ambiguity into repeatable playbooks.",
    iconName: "layers",
  },
  {
    name: "Business Development",
    slug: "business-development",
    description:
      "Build strategic partnerships, win early enterprise pilots, and unlock revenue opportunities from scratch.",
    iconName: "briefcase",
  },
  {
    name: "Founding Generalist",
    slug: "founding-generalist",
    description:
      "Wear multiple hats in early-stage teams across research, product ops, customer discovery, and execution.",
    iconName: "sparkles",
  },
];

export interface AdminDashboardData {
  jobs: Job[];
  mentors: Mentor[];
  resources: Resource[];
  mentorApplications: MentorApplication[];
  mentorshipRequests: MentorshipRequest[];
  communitySubmissions: CommunitySubmission[];
}
