# FounderRoles.in — MVP v1.0

**Tagline:** Your entry into the startup ecosystem.  
A curated startup career discovery, mentorship, career resources, and WhatsApp community platform built for students, freshers, and early-career operators (0–3 years) in India.

**Live GitHub Pages URL:** https://shrikargs7-cloud.github.io/founderroles/

---

## Tech Stack

- **Frontend:** Next.js 16 (Static Export for GitHub Pages), TypeScript, Tailwind CSS v4, Lucide React
- **Validation:** Zod
- **Backend & Database:** Supabase (PostgreSQL, Auth, Row Level Security) accessed cleanly via client SDK + RLS
- **Fonts:** Space Grotesk (headings & wordmark), Inter (body & UI)
- **Hosting:** GitHub Pages (automated via GitHub Actions), also ready to switch to Vercel if SSR is desired later

---

## Routes Included

| Route | Purpose |
| --- | --- |
| `/` | Homepage (Hero, Career Paths, Featured Opportunities, Learn From Operators, Why FounderRoles, Community CTA) |
| `/jobs` | Searchable, URL-synced directory with multi-filters |
| `/jobs/[slug]` & `/jobs/view?slug=...` | Full job details, verification badge, last-checked date, direct employer link |
| `/mentors` | Public directory of approved mentors with Request Mentorship modal |
| `/mentors/apply` | Become a Mentor application form |
| `/community` | WhatsApp Channel/Group info, privacy disclosure, guidelines, interest form |
| `/resources` | Category-filterable career knowledge guides |
| `/resources/[slug]` & `/resources/view?slug=...` | Article reading view |
| `/about`, `/privacy`, `/terms` | About Us, Privacy Policy, and Terms & Conditions |
| `/admin/login` | Admin authentication gate |
| `/admin` | Protected CRUD dashboard (Jobs, Mentors, Resources, Mentor Applications, Mentorship Requests, Community Submissions) |
| `/sitemap.xml`, `/robots.txt` | Static SEO sitemap and robots policy (disallows `/admin`) |

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build static export locally:

```bash
NEXT_PUBLIC_BASE_PATH=/founderroles NEXT_PUBLIC_SITE_URL=https://shrikargs7-cloud.github.io/founderroles npm run build
```

---

## Connecting Supabase on GitHub Pages

1. Create a Supabase project and run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) in the SQL Editor.
2. Create your admin account in **Supabase Dashboard → Authentication → Users**, then grant admin access:
   ```sql
   insert into public.admin_users (user_id, email)
   values ('<AUTH_USER_UUID>', 'admin@founderroles.in');
   ```
3. In GitHub: **Settings → Secrets and variables → Actions → New repository secret**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable anon key only — never add `SUPABASE_SERVICE_ROLE_KEY`)
   - Optional: `NEXT_PUBLIC_WHATSAPP_CHANNEL_URL`, `NEXT_PUBLIC_WHATSAPP_GROUP_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`
4. Re-run the **Deploy FounderRoles.in to GitHub Pages** workflow in the **Actions** tab (or push to `main`).
5. Once Supabase env vars are present, **Demo Data Mode** and the Demo Admin Preview button are automatically disabled, and `/admin` strictly requires an authenticated user present in `public.admin_users`.

---

## Replacing the FR Brand Logo

The approved logo slot lives in [`src/components/brand-logo.tsx`](src/components/brand-logo.tsx).  
Place official supplied SVG/PNG assets under `public/brand/` and update `BrandLogo` preserving aspect ratio (`h-9 w-auto`).
