import { z } from "zod";
import {
  APPLICATION_STATUSES,
  COMMUNITY_SUBMISSION_STATUSES,
  EMPLOYMENT_TYPES,
  JOB_CATEGORIES,
  MENTOR_APPROVAL_STATUSES,
  PUBLISHED_STATUSES,
  REQUEST_STATUSES,
  RESOURCE_CATEGORIES,
  VERIFICATION_STATUSES,
  WORK_MODES,
} from "@/types/database";

export const safeHttpUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid URL starting with https:// or http://" }
  );

export const optionalSafeHttpUrlSchema = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid URL starting with https:// or http://" }
  );

export const jobSchema = z.object({
  title: z.string().trim().min(3, "Job title must be at least 3 characters").max(120),
  slug: z.string().trim().min(3, "Slug is required").max(120),
  company_name: z.string().trim().min(2, "Company name is required").max(100),
  company_logo: optionalSafeHttpUrlSchema,
  category: z.enum(JOB_CATEGORIES),
  location: z.string().trim().min(2, "Location is required").max(100),
  work_mode: z.enum(WORK_MODES),
  employment_type: z.enum(EMPLOYMENT_TYPES),
  experience_required: z
    .string()
    .trim()
    .min(2, "Experience requirement is required")
    .max(60),
  compensation: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null)),
  description: z
    .string()
    .trim()
    .min(20, "Role overview must be at least 20 characters")
    .max(4000),
  responsibilities: z
    .array(z.string().trim().min(2))
    .min(1, "Add at least one responsibility"),
  requirements: z
    .array(z.string().trim().min(2))
    .min(1, "Add at least one requirement"),
  application_url: safeHttpUrlSchema,
  application_deadline: z
    .string()
    .trim()
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null))
    .refine(
      (val) => {
        if (!val) return true;
        return /^\d{4}-\d{2}-\d{2}$/.test(val);
      },
      { message: "Deadline must be a valid YYYY-MM-DD date" }
    ),
  verification_status: z.enum(VERIFICATION_STATUSES),
  is_featured: z.boolean().default(false),
});

export const mentorSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  designation: z.string().trim().min(2, "Designation is required").max(100),
  company: z.string().trim().min(2, "Company is required").max(100),
  expertise: z
    .array(z.string().trim().min(2))
    .min(1, "Add at least one area of expertise"),
  biography: z
    .string()
    .trim()
    .min(15, "Short biography must be at least 15 characters")
    .max(1200),
  profile_image: optionalSafeHttpUrlSchema,
  linkedin_url: safeHttpUrlSchema,
  approval_status: z.enum(MENTOR_APPROVAL_STATUSES),
});

export const mentorApplicationSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(150),
  linkedin_url: safeHttpUrlSchema,
  designation: z
    .string()
    .trim()
    .min(2, "Current designation is required")
    .max(100),
  company: z.string().trim().min(2, "Company name is required").max(100),
  expertise: z
    .array(z.string().trim().min(2))
    .min(1, "Enter at least one area of expertise"),
  experience: z
    .string()
    .trim()
    .min(10, "Please summarize your experience")
    .max(1500),
  introduction: z
    .string()
    .trim()
    .min(20, "Please write a brief introduction (min 20 characters)")
    .max(1500),
  why_mentor: z
    .string()
    .trim()
    .min(15, "Please share why you want to mentor (min 15 characters)")
    .max(1500),
});

export const mentorshipRequestSchema = z.object({
  mentor_id: z.string().trim().min(1).nullable(),
  mentor_name: z.string().trim().min(2).max(100),
  requester_name: z.string().trim().min(2, "Your name is required").max(100),
  requester_email: z.string().trim().email("Enter a valid email address").max(150),
  linkedin_url: safeHttpUrlSchema,
  current_role: z
    .string()
    .trim()
    .min(2, "Share your current role or degree")
    .max(120),
  message: z
    .string()
    .trim()
    .min(20, "Please include a thoughtful note (min 20 characters)")
    .max(1200),
});

export const resourceSchema = z.object({
  title: z.string().trim().min(4, "Title must be at least 4 characters").max(160),
  slug: z.string().trim().min(3, "Slug is required").max(160),
  category: z.enum(RESOURCE_CATEGORIES),
  excerpt: z
    .string()
    .trim()
    .min(15, "Short description must be at least 15 characters")
    .max(400),
  content: z
    .string()
    .trim()
    .min(40, "Article content must be at least 40 characters")
    .max(25000),
  cover_image: optionalSafeHttpUrlSchema,
  published_status: z.enum(PUBLISHED_STATUSES),
});

export const communitySubmissionSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(150),
  interest: z
    .string()
    .trim()
    .min(5, "Tell us briefly what brings you to FounderRoles")
    .max(500),
});

export const statusUpdateSchemas = {
  verification: z.enum(VERIFICATION_STATUSES),
  application: z.enum(APPLICATION_STATUSES),
  request: z.enum(REQUEST_STATUSES),
  community: z.enum(COMMUNITY_SUBMISSION_STATUSES),
};

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
