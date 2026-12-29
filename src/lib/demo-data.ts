import type {
  AdminDashboardData,
  CommunitySubmission,
  Job,
  Mentor,
  MentorApplication,
  MentorshipRequest,
  Resource,
} from "@/types/database";

// ============================================================================
// DEMO CONTENT ONLY — Used solely when Supabase env vars are not configured.
// Clearly labeled in UI with a Demo Data notice. Never publish fake listings.
// ============================================================================

const NOW = new Date("2026-12-29T09:00:00.000Z");

function daysAgo(days: number): string {
  return new Date(NOW.getTime() - days * 86_400_000).toISOString();
}

function daysFromNowDate(days: number): string {
  return new Date(NOW.getTime() + days * 86_400_000).toISOString().slice(0, 10);
}

export const DEMO_JOBS: Job[] = [
  {
    id: "demo-job-1",
    title: "Founder's Office Associate",
    slug: "founders-office-associate-kestrel-labs-demo",
    company_name: "Kestrel Labs (Demo)",
    company_logo: null,
    category: "Founder's Office",
    location: "Bengaluru, India",
    work_mode: "On-site",
    employment_type: "Full-time",
    experience_required: "0–1 years",
    compensation: "₹8L – ₹12L LPA",
    description:
      "Work directly with the co-founders at a Seed-stage B2B developer infrastructure startup. You will turn high-priority strategic ideas into shipped experiments across customer discovery, GTM readiness, hiring coordination, and investor reporting.",
    responsibilities: [
      "Own weekly leadership sprint cadence, OKR tracking, and board/investor memo drafting.",
      "Conduct structured market and competitor research to validate pricing and packaging.",
      "Coordinate cross-functional initiatives spanning product, outbound sales, and hiring.",
      "Shadow founder sales calls, synthesize insights, and drive follow-up execution.",
    ],
    requirements: [
      "0–1 years of experience in early-stage startups, consulting, or standout internships.",
      "Sharp written communication and structured problem-solving ability.",
      "Comfort with spreadsheets, basic analytics, and working amid ambiguity.",
      "Strong ownership mindset with bias toward moving projects to completion.",
    ],
    application_url: "https://example.com/demo-apply/founders-office",
    application_deadline: daysFromNowDate(21),
    verification_status: "verified_active",
    last_verified_at: daysAgo(1),
    is_featured: true,
    created_at: daysAgo(3),
    updated_at: daysAgo(1),
  },
  {
    id: "demo-job-2",
    title: "Growth & GTM Intern",
    slug: "growth-gtm-intern-orbitpay-demo",
    company_name: "OrbitPay Systems (Demo)",
    company_logo: null,
    category: "Growth & GTM",
    location: "Mumbai, India",
    work_mode: "Hybrid",
    employment_type: "Internship",
    experience_required: "Fresher / 0 years",
    compensation: "₹25,000 – ₹35,000 / month",
    description:
      "Join the growth team of a B2B treasury and payout platform serving mid-market CFOs in India. This 6-month internship offers direct exposure to outbound playbooks, funnel diagnostics, and product launch distribution.",
    responsibilities: [
      "Design and execute targeted email and LinkedIn outbound sequences with A/B copy tests.",
      "Analyze landing page conversion and onboarding drop-offs inside the CRM and analytics stack.",
      "Support webinar programming, founder content distribution, and GTM launch checklists.",
    ],
    requirements: [
      "Final-year student or recent graduate curious about B2B distribution and analytics.",
      "Ability to write crisp, non-spammy messaging for business buyers.",
      "Available full-time for 6 months (PPO conversion based on performance).",
    ],
    application_url: "https://example.com/demo-apply/growth-gtm",
    application_deadline: daysFromNowDate(6),
    verification_status: "closing_soon",
    last_verified_at: daysAgo(1),
    is_featured: true,
    created_at: daysAgo(5),
    updated_at: daysAgo(1),
  },
  {
    id: "demo-job-3",
    title: "Strategy & Operations Analyst",
    slug: "strategy-ops-analyst-meridian-health-demo",
    company_name: "Meridian Health (Demo)",
    company_logo: null,
    category: "Strategy & Operations",
    location: "Gurugram, India",
    work_mode: "Hybrid",
    employment_type: "Full-time",
    experience_required: "1–2 years",
    compensation: null,
    description:
      "Help scale clinic partnerships and regional supply operations for a Series A healthcare platform. Note: compensation is intentionally undisclosed in this demo record to reflect how undisclosed listings render cleanly.",
    responsibilities: [
      "Maintain city-level unit economics dashboards and SLA turnaround tracking.",
      "Partner with regional ops managers to diagnose bottlenecks and roll out SOPs.",
      "Support expansion playbooks for launching two new Tier-1 cities over the next quarter.",
    ],
    requirements: [
      "1–2 years in operations, analytics, or early-stage startup execution.",
      "Strong Excel / Google Sheets modelling skills; familiarity with SQL is a strong plus.",
      "Willingness to dive into field data and iterate on operational processes.",
    ],
    application_url: "https://example.com/demo-apply/strategy-ops",
    application_deadline: null,
    verification_status: "verified_active",
    last_verified_at: daysAgo(2),
    is_featured: true,
    created_at: daysAgo(6),
    updated_at: daysAgo(2),
  },
  {
    id: "demo-job-4",
    title: "Chief of Staff — Early Stage",
    slug: "chief-of-staff-gridline-ai-demo",
    company_name: "Gridline AI (Demo)",
    company_logo: null,
    category: "Chief of Staff",
    location: "Bengaluru, India",
    work_mode: "On-site",
    employment_type: "Full-time",
    experience_required: "2–3 years",
    compensation: "₹18L – ₹26L LPA",
    description:
      "Partner closely with the CEO of a 16-person enterprise AI company preparing for Series A. You will coordinate strategic priorities, enterprise pilot follow-through, and internal operating rhythm.",
    responsibilities: [
      "Run leadership reviews, prioritize quarterly bets, and track cross-team dependencies.",
      "Lead investor updates, data-room preparation, and strategic partner outreach.",
      "Own key internal projects ranging from talent pipeline design to pricing reviews.",
    ],
    requirements: [
      "2–3 years in Founder's Office, strategy consulting, venture capital, or fast-growing startups.",
      "Track record of driving complex multi-stakeholder projects end to end.",
      "High discretion, calm judgment, and strong executive writing skills.",
    ],
    application_url: "https://example.com/demo-apply/chief-of-staff",
    application_deadline: null,
    verification_status: "verified_active",
    last_verified_at: daysAgo(3),
    is_featured: true,
    created_at: daysAgo(7),
    updated_at: daysAgo(3),
  },
  {
    id: "demo-job-5",
    title: "Business Development Associate",
    slug: "business-development-associate-freightly-demo",
    company_name: "Freightly Cloud (Demo)",
    company_logo: null,
    category: "Business Development",
    location: "Remote, India",
    work_mode: "Remote",
    employment_type: "Full-time",
    experience_required: "0–1 years",
    compensation: "₹6L – ₹9L LPA + variable",
    description:
      "Drive early customer conversations and strategic logistics partnerships across manufacturing hubs in West and South India. Great entry path into B2B SaaS revenue roles.",
    responsibilities: [
      "Qualify inbound leads and build prospect lists across mid-market supply chain teams.",
      "Coordinate product demos with founders and maintain clean CRM pipeline hygiene.",
      "Capture objection patterns and share weekly feedback with product and GTM leads.",
    ],
    requirements: [
      "0–1 years in inside sales, partnerships, or customer-facing startup internships.",
      "Clear spoken and written communication with genuine curiosity about B2B workflows.",
    ],
    application_url: "https://example.com/demo-apply/business-development",
    application_deadline: daysFromNowDate(18),
    verification_status: "unverified",
    last_verified_at: null,
    is_featured: true,
    created_at: daysAgo(9),
    updated_at: daysAgo(9),
  },
  {
    id: "demo-job-6",
    title: "Founding Generalist",
    slug: "founding-generalist-ledgerloop-demo",
    company_name: "LedgerLoop (Demo)",
    company_logo: null,
    category: "Founding Generalist",
    location: "Hyderabad, India",
    work_mode: "On-site",
    employment_type: "Full-time",
    experience_required: "0–1 years",
    compensation: null,
    description:
      "An archived demo listing illustrating how expired roles appear on FounderRoles.in with a clear closed-application banner rather than returning a broken link.",
    responsibilities: [
      "Support early customer onboarding, documentation, and product feedback synthesis.",
      "Assist founders with pilot deployments and vendor evaluations.",
    ],
    requirements: [
      "Comfort jumping across functions in a small, fast-moving team.",
      "Strong research and execution discipline.",
    ],
    application_url: "https://example.com/demo-apply/founding-generalist",
    application_deadline: daysAgo(4).slice(0, 10),
    verification_status: "expired",
    last_verified_at: daysAgo(4),
    is_featured: false,
    created_at: daysAgo(28),
    updated_at: daysAgo(4),
  },
];

export const DEMO_MENTORS: Mentor[] = [
  {
    id: "demo-mentor-1",
    name: "Ananya Verma (Demo)",
    designation: "Chief of Staff",
    company: "FinStack India (Demo)",
    expertise: ["Founder's Office", "Chief of Staff", "Series A Readiness"],
    biography:
      "Sample mentor profile for preview. Works directly with the CEO on board cadence, strategic planning, and cross-functional GTM alignment across a 140-person fintech.",
    profile_image: null,
    linkedin_url: "https://www.linkedin.com",
    approval_status: "approved",
    created_at: daysAgo(20),
  },
  {
    id: "demo-mentor-2",
    name: "Rohan Kulkarni (Demo)",
    designation: "Head of Growth",
    company: "ParcelFlow (Demo)",
    expertise: ["Growth & GTM", "B2B Outbound", "Funnel Analytics"],
    biography:
      "Sample mentor profile for preview. Scaled demand generation and lifecycle activation from 0 to 1,200 SMB logistics customers across India.",
    profile_image: null,
    linkedin_url: "https://www.linkedin.com",
    approval_status: "approved",
    created_at: daysAgo(18),
  },
  {
    id: "demo-mentor-3",
    name: "Meera Nair (Demo)",
    designation: "VP Strategy & Ops",
    company: "CartBridge (Demo)",
    expertise: ["Strategy & Operations", "City Launches", "Unit Economics"],
    biography:
      "Sample mentor profile for preview. Built regional operations playbooks and analytics teams across six metro markets after starting as a Founder's Office associate.",
    profile_image: null,
    linkedin_url: "https://www.linkedin.com",
    approval_status: "approved",
    created_at: daysAgo(15),
  },
  {
    id: "demo-mentor-4",
    name: "Siddharth Rao (Demo)",
    designation: "Founding Operator",
    company: "StackPulse (Demo)",
    expertise: ["Founding Generalist", "Business Development", "Enterprise Pilots"],
    biography:
      "Sample mentor profile for preview. Joined as employee #3 to run early customer discovery, partnerships, and first enterprise deployments.",
    profile_image: null,
    linkedin_url: "https://www.linkedin.com",
    approval_status: "approved",
    created_at: daysAgo(12),
  },
];

export const DEMO_RESOURCES: Resource[] = [
  {
    id: "demo-res-1",
    title: "What Actually Happens in a Founder's Office Role?",
    slug: "what-happens-in-founders-office-role-demo",
    category: "Understanding Founder's Office",
    excerpt:
      "A practical breakdown of daily responsibilities, reporting lines, and how to evaluate whether a Founder's Office role will accelerate your career.",
    content: `## Why Founder's Office roles exist

Early-stage founders face dozens of urgent, ambiguous problems that do not yet warrant a dedicated department. A Founder's Office associate fills that gap by scoping problems quickly, running structured experiments, and handing off repeatable playbooks as the team grows.

## Core work you will likely own

- Preparing investor updates, monthly KPI reviews, and board narrative decks.
- Conducting customer discovery interviews and competitor pricing teardowns.
- Launching 0-to-1 GTM, hiring, or operational workflows before dedicated managers join.
- Acting as a force multiplier for the founder across leadership reviews and follow-through.

## Questions to ask before accepting an offer

- Who will I report to directly, and how often do we review priorities together?
- What three concrete outcomes define success in the first 90 days?
- Where did previous Founder's Office associates transition after 12–18 months?

## Common red flags

Be cautious of roles that bundle unrelated administrative errands with no real business ownership or clear feedback loops. The best Founder's Office roles give you context, accountability, and room to grow into a function lead.`,
    cover_image: null,
    published_status: "published",
    created_at: daysAgo(14),
  },
  {
    id: "demo-res-2",
    title: "Breaking Into Startup Growth & GTM With 0–2 Years Experience",
    slug: "breaking-into-startup-growth-gtm-demo",
    category: "How to enter startup Growth roles",
    excerpt:
      "How to build proof-of-work projects, understand funnel metrics, and stand out for early-stage Growth and GTM openings in India.",
    content: `## Stop applying with generic marketing resumes

Startup growth teams care deeply about measurable experimentation. Instead of listing broad keywords, document one teardown of the company's onboarding flow, outbound angle, or landing page conversion path.

## Three foundational skills to sharpen

- Channel fundamentals: outbound email/LinkedIn, SEO content loops, partnerships, and paid testing.
- Funnel math: CAC, activation rate, reply-to-demo conversion, and retention cohorts.
- Rapid execution: launching clean tests within a week rather than polishing decks for a month.

## A simple 48-hour proof-of-work sprint

Pick three startups you admire. Write a concise 1-page memo covering their ideal customer profile, one acquisition bottleneck you observed, and two testable experiments with success metrics.`,
    cover_image: null,
    published_status: "published",
    created_at: daysAgo(11),
  },
  {
    id: "demo-res-3",
    title: "Strategy & Operations Playbook for Early-Career Operators",
    slug: "strategy-and-operations-playbook-demo",
    category: "Strategy and Operations career guides",
    excerpt:
      "Learn the difference between corporate strategy and startup Strategy & Ops—and the analytical habits that make teams rely on you.",
    content: `## Strategy without execution does not survive at Seed or Series A

In startups, Strategy & Ops roles sit right between the spreadsheet and the real world. You diagnose where revenue, supply, or onboarding breaks down, design a practical fix, and stay accountable until the metric moves.

## Core toolkit

- Clean spreadsheet modelling and cohort breakdowns.
- Basic SQL for pulling operational metrics without waiting on engineering.
- Clear SOP writing so frontline teams can repeat what works.

## How to demonstrate readiness in interviews

Walk through a messy process you simplified—even in college clubs, freelance projects, or internships—and highlight the before/after metric change.`,
    cover_image: null,
    published_status: "published",
    created_at: daysAgo(8),
  },
  {
    id: "demo-res-4",
    title: "How to Prepare for Startup Case & Founder Interviews",
    slug: "startup-interview-preparation-guide-demo",
    category: "Startup interview preparation",
    excerpt:
      "What founders actually evaluate in take-home assignments, unstructured case discussions, and culture conversations.",
    content: `## What founders look for

Unlike large campus recruiters, early-stage founders rarely optimize for textbook polish. They look for clarity of thought, intellectual honesty, speed of learning, and genuine interest in the problem space.

## Handling take-home assignments

- Lead with your recommendation and key assumptions in the first five lines.
- Separate verified facts from estimates—never fabricate numbers.
- Keep slides or memos tight (3–5 crisp pages beat 25 filler slides).

## Closing the interview strong

Ask thoughtful questions about the company's current constraint, how decisions get debated internally, and what the strongest early hires did differently in their first quarter.`,
    cover_image: null,
    published_status: "published",
    created_at: daysAgo(6),
  },
  {
    id: "demo-res-5",
    title: "Five Skills Early-Stage Startups Value Over Pedigree",
    slug: "skills-required-early-stage-startups-demo",
    category: "Skills required in early-stage startups",
    excerpt:
      "Practical operator capabilities that help students and freshers compete effectively for high-ownership startup roles.",
    content: `## High agency wins

Early-stage teams reward people who spot gaps, communicate trade-offs early, and ship solutions without waiting for step-by-step instructions.

## The five compounding skills

- Crisp async writing (memos, updates, customer follow-ups).
- Structured decomposition of messy problems.
- Spreadsheet fluency and metric literacy.
- Direct customer empathy gained through real conversations.
- Reliable follow-through and realistic deadline management.`,
    cover_image: null,
    published_status: "published",
    created_at: daysAgo(4),
  },
  {
    id: "demo-res-6",
    title: "Operator Notes: Transitioning From Generalist to Function Lead",
    slug: "operator-notes-generalist-to-lead-demo",
    category: "Experiences and insights from startup operators",
    excerpt:
      "Patterns from early-career operators in India who started in Founder's Office roles and grew into Growth, Ops, or Product leadership.",
    content: `## Earn depth after breadth

Spending your first year as a generalist gives you rare visibility across product, sales, customer success, and finance. The biggest career leap happens when you double down on one repeatable bottleneck and own its outcome completely.

## Practical habits

- Keep a weekly log of shipped initiatives and measurable outcomes.
- Ask for candid feedback every month rather than waiting for annual reviews.
- Build a peer circle of operators at similar stages so you learn faster from real experiments.`,
    cover_image: null,
    published_status: "published",
    created_at: daysAgo(2),
  },
];

export const DEMO_MENTOR_APPLICATIONS: MentorApplication[] = [
  {
    id: "demo-app-1",
    name: "Vikram Deshmukh (Demo)",
    email: "vikram.demo@example.com",
    linkedin_url: "https://www.linkedin.com",
    designation: "Director of Strategy",
    company: "CloudLedger (Demo)",
    expertise: ["Chief of Staff", "Strategy & Operations"],
    experience: "6 years across management consulting and Series B SaaS operations in Bengaluru.",
    introduction: "Previously Chief of Staff to the co-founder during Series A and B scaling.",
    why_mentor: "Happy to guide early-career operators exploring non-engineering startup paths.",
    status: "pending",
    created_at: daysAgo(2),
  },
];

export const DEMO_MENTORSHIP_REQUESTS: MentorshipRequest[] = [
  {
    id: "demo-req-1",
    mentor_id: "demo-mentor-1",
    mentor_name: "Ananya Verma (Demo)",
    requester_name: "Aarav Mehta (Demo)",
    requester_email: "aarav.demo@example.com",
    linkedin_url: "https://www.linkedin.com",
    current_role: "Final-year Economics Student",
    message: "Preparing for Founder's Office interviews and would appreciate feedback on how to structure take-home memos.",
    status: "new",
    created_at: daysAgo(1),
  },
];

export const DEMO_COMMUNITY_SUBMISSIONS: CommunitySubmission[] = [
  {
    id: "demo-comm-1",
    name: "Priya Sharma (Demo)",
    email: "priya.demo@example.com",
    interest: "Exploring Founder's Office and Growth roles in Bengaluru startups.",
    status: "new",
    created_at: daysAgo(1),
  },
];

export function getDemoAdminData(): AdminDashboardData {
  return {
    jobs: DEMO_JOBS,
    mentors: DEMO_MENTORS,
    resources: DEMO_RESOURCES,
    mentorApplications: DEMO_MENTOR_APPLICATIONS,
    mentorshipRequests: DEMO_MENTORSHIP_REQUESTS,
    communitySubmissions: DEMO_COMMUNITY_SUBMISSIONS,
  };
}
