-- ============================================================================
-- DEMO DATA ONLY — FOR LOCAL DEVELOPMENT, DO NOT RUN IN PRODUCTION
-- FounderRoles.in strictly prohibits publishing fake job listings or mentors.
-- Replace with real, verified listings and consented mentors before launch.
-- ============================================================================

insert into public.jobs (
  title, slug, company_name, category, location, work_mode, employment_type,
  experience_required, compensation, description, responsibilities, requirements,
  application_url, application_deadline, verification_status, last_verified_at, is_featured
) values
(
  'Founder''s Office Associate (Demo)',
  'founders-office-associate-kestrel-labs-demo',
  'Kestrel Labs (Demo)',
  'Founder''s Office',
  'Bengaluru, India',
  'On-site',
  'Full-time',
  '0–1 years',
  '₹8L – ₹12L LPA',
  'Demo listing illustrating a high-ownership Founder''s Office role working directly with the founding team on GTM experiments, investor updates, and cross-functional execution.',
  array[
    'Own weekly leadership sprints, OKR tracking, and board update preparation.',
    'Run 0-to-1 research across customer segments, pricing, and partnerships.',
    'Coordinate product, sales, and hiring priorities directly with the founders.'
  ],
  array[
    'Strong structured thinking and crisp written communication.',
    'Comfort with spreadsheets, SQL basics, and ambiguous early-stage problem solving.',
    '0–1 years of experience in consulting, startups, or standout internships.'
  ],
  'https://example.com/demo-apply/founders-office',
  current_date + interval '21 days',
  'verified_active',
  now(),
  true
),
(
  'Growth & GTM Intern (Demo)',
  'growth-gtm-intern-orbitpay-demo',
  'OrbitPay Systems (Demo)',
  'Growth & GTM',
  'Mumbai, India',
  'Hybrid',
  'Internship',
  'Fresher / 0 years',
  '₹25,000 – ₹35,000 / month',
  'Demo listing showcasing an early-career Growth & GTM internship focused on outbound experimentation, funnel analytics, and launch playbooks for B2B fintech.',
  array[
    'Execute outbound campaigns and track reply-to-demo conversion rates.',
    'Analyze activation drop-offs and propose landing page experiments.',
    'Support product launch calendars and community distribution.'
  ],
  array[
    'Hands-on curiosity about B2B distribution and analytics tools.',
    'Ability to write concise copy for founders and finance leaders.',
    'Available for a 6-month internship with potential PPO conversion.'
  ],
  'https://example.com/demo-apply/growth-gtm',
  current_date + interval '10 days',
  'closing_soon',
  now() - interval '1 day',
  true
),
(
  'Strategy & Operations Analyst (Demo)',
  'strategy-ops-analyst-meridian-health-demo',
  'Meridian Health (Demo)',
  'Strategy & Operations',
  'Gurugram, India',
  'Hybrid',
  'Full-time',
  '1–2 years',
  null,
  'Demo listing illustrating a Strategy & Operations role where compensation is intentionally omitted to demonstrate undisclosed salary handling.',
  array[
    'Build city-level supply-demand dashboards and unit economics trackers.',
    'Partner with regional operations leads to streamline onboarding turnaround time.',
    'Document repeatable SOPs for upcoming city launches.'
  ],
  array[
    '1–2 years in operations, analytics, or early-stage startup execution.',
    'Strong Excel / Google Sheets modelling ability; SQL is a plus.',
    'Bias toward getting into field data and solving operational bottlenecks.'
  ],
  'https://example.com/demo-apply/strategy-ops',
  null,
  'verified_active',
  now() - interval '2 days',
  true
),
(
  'Chief of Staff — Early Stage (Demo)',
  'chief-of-staff-gridline-ai-demo',
  'Gridline AI (Demo)',
  'Chief of Staff',
  'Bengaluru, India',
  'On-site',
  'Full-time',
  '2–3 years',
  '₹18L – ₹26L LPA',
  'Demo listing highlighting an early-stage Chief of Staff role supporting a Seed-stage B2B AI team during Series A preparation.',
  array[
    'Partner with CEO on strategic planning, hiring pipelines, and investor relations.',
    'Lead cross-functional initiatives spanning enterprise pilots and customer success.',
    'Establish internal operating cadence as the team scales from 15 to 40 people.'
  ],
  array[
    '2–3 years in Founder''s Office, strategy consulting, or high-growth operations.',
    'Proven track record owning multi-stakeholder projects end to end.'
  ],
  'https://example.com/demo-apply/chief-of-staff',
  null,
  'verified_active',
  now() - interval '3 days',
  true
)
on conflict (slug) do nothing;

insert into public.mentors (
  name, designation, company, expertise, biography, linkedin_url, approval_status
) values
(
  'Ananya Verma (Demo)',
  'Chief of Staff',
  'FinStack India (Demo)',
  array['Founder''s Office', 'Chief of Staff', 'Series A Readiness'],
  'Demo mentor profile. Leads strategic initiatives, board reporting, and hiring cadence at a Series B B2B fintech.',
  'https://www.linkedin.com',
  'approved'
),
(
  'Rohan Kulkarni (Demo)',
  'Head of Growth',
  'ParcelFlow (Demo)',
  array['Growth & GTM', 'B2B Outbound', 'Funnel Analytics'],
  'Demo mentor profile. Built demand generation and lifecycle growth from zero to 1,200 SMB customers across India.',
  'https://www.linkedin.com',
  'approved'
);

insert into public.resources (
  title, slug, category, excerpt, content, published_status
) values
(
  'What Actually Happens in a Founder''s Office Role? (Demo)',
  'what-happens-in-founders-office-role-demo',
  'Understanding Founder''s Office',
  'A grounded breakdown of day-to-day responsibilities, reporting lines, and how to judge whether a Founder''s Office role will accelerate your career.',
  E'## Why Founder''s Office roles exist\n\nEarly-stage founders face dozens of urgent, ambiguous problems that do not yet deserve a full department. A Founder''s Office associate bridges that gap by scoping problems, running fast experiments, and handing over repeatable systems.\n\n## Core work you will likely own\n\n- Preparing investor updates, board decks, and monthly KPI reviews.\n- Running customer discovery interviews and pricing research.\n- Launching 0-to-1 operational or GTM workflows before dedicated teams are hired.\n\n## How to evaluate the role before joining\n\nAsk who you report to directly, what three outcomes define success in the first 90 days, and which past associates transitioned into ownership roles.',
  'published'
)
on conflict (slug) do nothing;
