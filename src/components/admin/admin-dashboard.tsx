"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Inbox,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  adminSignOutClient,
  deleteJobClient,
  deleteMentorClient,
  deleteResourceClient,
  reviewMentorApplicationClient,
  saveJobClient,
  saveMentorClient,
  saveResourceClient,
  toggleJobFeaturedClient,
  updateCommunitySubmissionStatusClient,
  updateJobStatusClient,
  updateMentorshipRequestStatusClient,
} from "@/lib/client-data";
import { VerificationBadge } from "@/components/verification-badge";
import {
  cn,
  formatDate,
  parseCommaList,
  parseMultilineList,
  slugify,
} from "@/lib/utils";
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
  type AdminDashboardData,
  type ApplicationStatus,
  type CommunitySubmissionStatus,
  type Job,
  type Mentor,
  type RequestStatus,
  type Resource,
  type VerificationStatus,
} from "@/types/database";

type TabKey = "overview" | "jobs" | "mentors" | "resources" | "submissions";

interface AdminDashboardProps {
  initialData: AdminDashboardData;
  isDemo: boolean;
  adminEmail: string;
}

export function AdminDashboard({
  initialData,
  isDemo,
  adminEmail,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("overview");
  const [jobs, setJobs] = useState<Job[]>(initialData.jobs);
  const [mentors, setMentors] = useState<Mentor[]>(initialData.mentors);
  const [resources, setResources] = useState<Resource[]>(initialData.resources);
  const [applications, setApplications] = useState(
    initialData.mentorApplications
  );
  const [requests, setRequests] = useState(initialData.mentorshipRequests);
  const [community, setCommunity] = useState(initialData.communitySubmissions);

  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const [editingJob, setEditingJob] = useState<Job | "new" | null>(null);
  const [editingMentor, setEditingMentor] = useState<Mentor | "new" | null>(
    null
  );
  const [editingResource, setEditingResource] = useState<
    Resource | "new" | null
  >(null);

  const notify = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSignOut = async () => {
    await adminSignOutClient();
    router.replace("/admin/login");
  };

  const pendingAppsCount = applications.filter(
    (a) => a.status === "pending"
  ).length;
  const newRequestsCount = requests.filter((r) => r.status === "new").length;
  const newCommunityCount = community.filter((c) => c.status === "new").length;
  const totalOpenInbox = pendingAppsCount + newRequestsCount + newCommunityCount;

  const tabs: Array<{
    key: TabKey;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "jobs", label: "Jobs", icon: Briefcase, badge: jobs.length },
    { key: "mentors", label: "Mentors", icon: Users, badge: mentors.length },
    {
      key: "resources",
      label: "Resources",
      icon: BookOpen,
      badge: resources.length,
    },
    {
      key: "submissions",
      label: "Applications & Inbox",
      icon: Inbox,
      badge: totalOpenInbox > 0 ? totalOpenInbox : undefined,
    },
  ];

  const handleJobStatus = (jobId: string, status: VerificationStatus) => {
    if (isDemo) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {
                ...j,
                verification_status: status,
                last_verified_at:
                  status === "verified_active"
                    ? new Date().toISOString()
                    : j.last_verified_at,
              }
            : j
        )
      );
      notify("success", "Demo mode: Verification status updated locally.");
      return;
    }
    startTransition(async () => {
      const res = await updateJobStatusClient(jobId, status);
      if (res.success) {
        setJobs((prev) =>
          prev.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  verification_status: status,
                  last_verified_at:
                    status === "verified_active"
                      ? new Date().toISOString()
                      : j.last_verified_at,
                }
              : j
          )
        );
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleToggleFeatured = (job: Job) => {
    const next = !job.is_featured;
    if (isDemo) {
      setJobs((prev) =>
        prev.map((j) => (j.id === job.id ? { ...j, is_featured: next } : j))
      );
      notify("success", "Demo mode: Featured state toggled locally.");
      return;
    }
    startTransition(async () => {
      const res = await toggleJobFeaturedClient(job.id, next);
      if (res.success) {
        setJobs((prev) =>
          prev.map((j) => (j.id === job.id ? { ...j, is_featured: next } : j))
        );
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleDeleteJob = (jobId: string) => {
    if (!window.confirm("Delete this job listing?")) return;
    if (isDemo) {
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
      notify("success", "Demo mode: Job removed from local preview.");
      return;
    }
    startTransition(async () => {
      const res = await deleteJobClient(jobId);
      if (res.success) {
        setJobs((prev) => prev.filter((j) => j.id !== jobId));
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleDeleteMentor = (mentorId: string) => {
    if (!window.confirm("Remove this mentor profile?")) return;
    if (isDemo) {
      setMentors((prev) => prev.filter((m) => m.id !== mentorId));
      notify("success", "Demo mode: Mentor removed locally.");
      return;
    }
    startTransition(async () => {
      const res = await deleteMentorClient(mentorId);
      if (res.success) {
        setMentors((prev) => prev.filter((m) => m.id !== mentorId));
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleDeleteResource = (resourceId: string) => {
    if (!window.confirm("Delete this article?")) return;
    if (isDemo) {
      setResources((prev) => prev.filter((r) => r.id !== resourceId));
      notify("success", "Demo mode: Article removed locally.");
      return;
    }
    startTransition(async () => {
      const res = await deleteResourceClient(resourceId);
      if (res.success) {
        setResources((prev) => prev.filter((r) => r.id !== resourceId));
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleReviewApp = (appId: string, decision: ApplicationStatus) => {
    const target = applications.find((a) => a.id === appId);
    if (!target) return;

    if (isDemo) {
      setApplications((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status: decision } : a))
      );
      if (decision === "approved") {
        setMentors((prev) => [
          {
            id: `demo-mentor-${Date.now()}`,
            name: target.name,
            designation: target.designation,
            company: target.company,
            expertise: target.expertise,
            biography: target.introduction,
            profile_image: null,
            linkedin_url: target.linkedin_url,
            approval_status: "approved",
            created_at: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
      notify(
        "success",
        decision === "approved"
          ? "Demo mode: Approved and added to local mentors list."
          : `Demo mode: Application marked ${decision}.`
      );
      return;
    }

    startTransition(async () => {
      const res = await reviewMentorApplicationClient(appId, decision);
      if (res.success) {
        setApplications((prev) =>
          prev.map((a) => (a.id === appId ? { ...a, status: decision } : a))
        );
        if (res.newMentor) {
          setMentors((prev) => [res.newMentor!, ...prev]);
        }
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleRequestStatus = (reqId: string, status: RequestStatus) => {
    if (isDemo) {
      setRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status } : r))
      );
      notify("success", "Demo mode: Request status updated locally.");
      return;
    }
    startTransition(async () => {
      const res = await updateMentorshipRequestStatusClient(reqId, status);
      if (res.success) {
        setRequests((prev) =>
          prev.map((r) => (r.id === reqId ? { ...r, status } : r))
        );
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  const handleCommunityStatus = (
    subId: string,
    status: CommunitySubmissionStatus
  ) => {
    if (isDemo) {
      setCommunity((prev) =>
        prev.map((c) => (c.id === subId ? { ...c, status } : c))
      );
      notify("success", "Demo mode: Community submission updated locally.");
      return;
    }
    startTransition(async () => {
      const res = await updateCommunitySubmissionStatusClient(subId, status);
      if (res.success) {
        setCommunity((prev) =>
          prev.map((c) => (c.id === subId ? { ...c, status } : c))
        );
        notify("success", res.message);
      } else {
        notify("error", res.message);
      }
    });
  };

  return (
    <div className="min-h-[80vh] bg-[#F8FAFC] pb-16">
      <div className="border-b border-slate-200 bg-[#0F172A] text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Admin Dashboard
            </p>
            <h1 className="mt-1 font-heading text-2xl font-bold">
              FounderRoles Operations
            </h1>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Signed in as {adminEmail}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isDemo && (
              <span className="rounded-md border border-amber-400/50 bg-amber-500/20 px-3 py-1.5 text-xs font-medium text-amber-200">
                Demo Preview (Non-Persistent)
              </span>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3.5 text-sm font-medium transition-colors",
                  active
                    ? "border-[#2563EB] text-[#2563EB]"
                    : "border-transparent text-slate-600 hover:text-[#0F172A]"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
                {item.badge !== undefined && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                      active
                        ? "bg-blue-100 text-[#2563EB]"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {toast && (
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between rounded-lg border px-4 py-2.5 text-sm font-medium",
              toast.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            )}
          >
            <span>{toast.text}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Total Jobs",
                  value: jobs.length,
                  sub: `${
                    jobs.filter((j) => j.verification_status === "verified_active")
                      .length
                  } verified active`,
                },
                {
                  label: "Approved Mentors",
                  value: mentors.filter((m) => m.approval_status === "approved")
                    .length,
                  sub: `${mentors.length} total profiles`,
                },
                {
                  label: "Published Resources",
                  value: resources.filter((r) => r.published_status === "published")
                    .length,
                  sub: `${resources.length} total articles`,
                },
                {
                  label: "Pending Reviews",
                  value: totalOpenInbox,
                  sub: `${pendingAppsCount} mentor apps · ${newRequestsCount} requests`,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-xs font-medium text-[#94A3B8]">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-heading text-3xl font-bold text-[#0F172A]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  setTab("jobs");
                  setEditingJob("new");
                }}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#2563EB]/50"
              >
                <div>
                  <p className="font-heading text-base font-semibold text-[#0F172A]">
                    Add Job Listing
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Publish a verified startup opportunity
                  </p>
                </div>
                <Plus className="h-5 w-5 text-[#2563EB]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setTab("mentors");
                  setEditingMentor("new");
                }}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#2563EB]/50"
              >
                <div>
                  <p className="font-heading text-base font-semibold text-[#0F172A]">
                    Add Mentor Profile
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Add an operator who agreed to participate
                  </p>
                </div>
                <Plus className="h-5 w-5 text-[#2563EB]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setTab("resources");
                  setEditingResource("new");
                }}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#2563EB]/50"
              >
                <div>
                  <p className="font-heading text-base font-semibold text-[#0F172A]">
                    Publish Resource
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Create a new startup career guide
                  </p>
                </div>
                <Plus className="h-5 w-5 text-[#2563EB]" />
              </button>
            </div>
          </div>
        )}

        {tab === "jobs" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Jobs Management
              </h2>
              <button
                type="button"
                onClick={() => setEditingJob("new")}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Add Job
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Role / Company</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Last Checked</th>
                    <th className="px-4 py-3">Featured</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#0F172A]">
                          {job.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {job.company_name} · {job.location}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {job.category}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Verification status for ${job.title}`}
                          value={job.verification_status}
                          disabled={isPending}
                          onChange={(e) =>
                            handleJobStatus(
                              job.id,
                              e.target.value as VerificationStatus
                            )
                          }
                          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-[#0F172A]"
                        >
                          {VERIFICATION_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s.replace("_", " ")}
                            </option>
                          ))}
                        </select>
                        <div className="mt-1">
                          <VerificationBadge status={job.verification_status} />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {formatDate(job.last_verified_at) ?? "Never"}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(job)}
                          disabled={isPending}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium",
                            job.is_featured
                              ? "border-amber-300 bg-amber-50 text-amber-800"
                              : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                          )}
                        >
                          <Star
                            className={cn(
                              "h-3.5 w-3.5",
                              job.is_featured && "fill-amber-500 text-amber-500"
                            )}
                          />
                          {job.is_featured ? "Featured" : "Feature"}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingJob(job)}
                            aria-label={`Edit ${job.title}`}
                            className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteJob(job.id)}
                            aria-label={`Delete ${job.title}`}
                            className="rounded-md border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {jobs.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center text-sm text-slate-500"
                      >
                        No jobs added yet. Click &ldquo;Add Job&rdquo; to publish
                        your first listing.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "mentors" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Mentors Management
              </h2>
              <button
                type="button"
                onClick={() => setEditingMentor("new")}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Add Mentor
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-heading text-base font-semibold text-[#0F172A]">
                          {mentor.name}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {mentor.designation} · {mentor.company}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize",
                          mentor.approval_status === "approved"
                            ? "bg-emerald-50 text-emerald-700"
                            : mentor.approval_status === "pending"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-slate-100 text-slate-600"
                        )}
                      >
                        {mentor.approval_status}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs leading-5 text-slate-600">
                      {mentor.biography}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => setEditingMentor(mentor)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMentor(mentor.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              {mentors.length === 0 && (
                <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                  No mentors in the directory yet.
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "resources" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Resources &amp; Articles
              </h2>
              <button
                type="button"
                onClick={() => setEditingResource("new")}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                New Article
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {resources.map((resItem) => (
                    <tr key={resItem.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-[#0F172A]">
                        {resItem.title}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {resItem.category}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
                            resItem.published_status === "published"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          )}
                        >
                          {resItem.published_status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {formatDate(resItem.created_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingResource(resItem)}
                            aria-label={`Edit ${resItem.title}`}
                            className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteResource(resItem.id)}
                            aria-label={`Delete ${resItem.title}`}
                            className="rounded-md border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "submissions" && (
          <div className="space-y-8">
            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Mentor Applications ({applications.length})
              </h2>
              <div className="space-y-3">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-base font-semibold text-[#0F172A]">
                            {app.name}
                          </h3>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold capitalize text-slate-700">
                            {app.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {app.designation} at {app.company} · {app.email}
                        </p>
                        <p className="mt-2 text-xs leading-5 text-slate-700">
                          <strong>Experience:</strong> {app.experience}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-700">
                          <strong>Intro:</strong> {app.introduction}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-700">
                          <strong>Why mentor:</strong> {app.why_mentor}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleReviewApp(app.id, "approved")}
                          disabled={isPending || app.status === "approved"}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Approve &amp; Publish
                        </button>
                        <select
                          aria-label={`Status for ${app.name}`}
                          value={app.status}
                          onChange={(e) =>
                            handleReviewApp(
                              app.id,
                              e.target.value as ApplicationStatus
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                        >
                          {APPLICATION_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                {applications.length === 0 && (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                    No mentor applications submitted yet.
                  </p>
                )}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Mentorship Requests ({requests.length})
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Requester</th>
                      <th className="px-4 py-3">Mentor</th>
                      <th className="px-4 py-3">Message</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {requests.map((req) => (
                      <tr key={req.id}>
                        <td className="px-4 py-3">
                          <p className="font-medium text-[#0F172A]">
                            {req.requester_name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {req.requester_email} · {req.current_role}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs font-medium text-slate-700">
                          {req.mentor_name}
                        </td>
                        <td className="max-w-xs px-4 py-3 text-xs leading-5 text-slate-600">
                          {req.message}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={req.status}
                            onChange={(e) =>
                              handleRequestStatus(
                                req.id,
                                e.target.value as RequestStatus
                              )
                            }
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
                          >
                            {REQUEST_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                    {requests.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-4 py-6 text-center text-sm text-slate-500"
                        >
                          No mentorship requests yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                Community Submissions ({community.length})
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Member</th>
                      <th className="px-4 py-3">Interest</th>
                      <th className="px-4 py-3">Received</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {community.map((sub) => (
                      <tr key={sub.id}>
                        <td className="px-4 py-3">
                          <p className="font-medium text-[#0F172A]">
                            {sub.name}
                          </p>
                          <p className="text-xs text-slate-500">{sub.email}</p>
                        </td>
                        <td className="max-w-sm px-4 py-3 text-xs leading-5 text-slate-600">
                          {sub.interest}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500">
                          {formatDate(sub.created_at)}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={sub.status}
                            onChange={(e) =>
                              handleCommunityStatus(
                                sub.id,
                                e.target.value as CommunitySubmissionStatus
                              )
                            }
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
                          >
                            {COMMUNITY_SUBMISSION_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                    {community.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-4 py-6 text-center text-sm text-slate-500"
                        >
                          No community submissions yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>

      {editingJob && (
        <JobEditorModal
          job={editingJob === "new" ? null : editingJob}
          isDemo={isDemo}
          onClose={() => setEditingJob(null)}
          onSaved={(saved, message) => {
            setJobs((prev) => {
              const exists = prev.some((j) => j.id === saved.id);
              return exists
                ? prev.map((j) => (j.id === saved.id ? saved : j))
                : [saved, ...prev];
            });
            setEditingJob(null);
            notify("success", message);
          }}
        />
      )}

      {editingMentor && (
        <MentorEditorModal
          mentor={editingMentor === "new" ? null : editingMentor}
          isDemo={isDemo}
          onClose={() => setEditingMentor(null)}
          onSaved={(saved, message) => {
            setMentors((prev) => {
              const exists = prev.some((m) => m.id === saved.id);
              return exists
                ? prev.map((m) => (m.id === saved.id ? saved : m))
                : [saved, ...prev];
            });
            setEditingMentor(null);
            notify("success", message);
          }}
        />
      )}

      {editingResource && (
        <ResourceEditorModal
          resource={editingResource === "new" ? null : editingResource}
          isDemo={isDemo}
          onClose={() => setEditingResource(null)}
          onSaved={(saved, message) => {
            setResources((prev) => {
              const exists = prev.some((r) => r.id === saved.id);
              return exists
                ? prev.map((r) => (r.id === saved.id ? saved : r))
                : [saved, ...prev];
            });
            setEditingResource(null);
            notify("success", message);
          }}
        />
      )}
    </div>
  );
}

function JobEditorModal({
  job,
  isDemo,
  onClose,
  onSaved,
}: {
  job: Job | null;
  isDemo: boolean;
  onClose: () => void;
  onSaved: (job: Job, message: string) => void;
}) {
  const [title, setTitle] = useState(job?.title ?? "");
  const [slug, setSlug] = useState(job?.slug ?? "");
  const [companyName, setCompanyName] = useState(job?.company_name ?? "");
  const [companyLogo, setCompanyLogo] = useState(job?.company_logo ?? "");
  const [category, setCategory] = useState<string>(
    job?.category ?? JOB_CATEGORIES[0]
  );
  const [location, setLocation] = useState(job?.location ?? "");
  const [workMode, setWorkMode] = useState<string>(
    job?.work_mode ?? WORK_MODES[0]
  );
  const [employmentType, setEmploymentType] = useState<string>(
    job?.employment_type ?? EMPLOYMENT_TYPES[0]
  );
  const [experienceRequired, setExperienceRequired] = useState(
    job?.experience_required ?? "0–1 years"
  );
  const [compensation, setCompensation] = useState(job?.compensation ?? "");
  const [description, setDescription] = useState(job?.description ?? "");
  const [responsibilities, setResponsibilities] = useState(
    job?.responsibilities.join("\n") ?? ""
  );
  const [requirements, setRequirements] = useState(
    job?.requirements.join("\n") ?? ""
  );
  const [applicationUrl, setApplicationUrl] = useState(
    job?.application_url ?? ""
  );
  const [applicationDeadline, setApplicationDeadline] = useState(
    job?.application_deadline ?? ""
  );
  const [verificationStatus, setVerificationStatus] = useState<string>(
    job?.verification_status ?? "unverified"
  );
  const [isFeatured, setIsFeatured] = useState(job?.is_featured ?? false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload = {
      title,
      slug: slug || slugify(`${title}-${companyName}`),
      company_name: companyName,
      company_logo: companyLogo,
      category,
      location,
      work_mode: workMode,
      employment_type: employmentType,
      experience_required: experienceRequired,
      compensation,
      description,
      responsibilities,
      requirements,
      application_url: applicationUrl,
      application_deadline: applicationDeadline,
      verification_status: verificationStatus,
      is_featured: isFeatured,
    };

    if (isDemo) {
      const now = new Date().toISOString();
      onSaved(
        {
          id: job?.id ?? `demo-job-${Date.now()}`,
          title: payload.title,
          slug: payload.slug,
          company_name: payload.company_name,
          company_logo: payload.company_logo || null,
          category: payload.category as Job["category"],
          location: payload.location,
          work_mode: payload.work_mode as Job["work_mode"],
          employment_type: payload.employment_type as Job["employment_type"],
          experience_required: payload.experience_required,
          compensation: payload.compensation || null,
          description: payload.description,
          responsibilities: parseMultilineList(payload.responsibilities),
          requirements: parseMultilineList(payload.requirements),
          application_url: payload.application_url,
          application_deadline: payload.application_deadline || null,
          verification_status:
            payload.verification_status as Job["verification_status"],
          last_verified_at:
            payload.verification_status === "verified_active"
              ? now
              : job?.last_verified_at ?? null,
          is_featured: payload.is_featured,
          created_at: job?.created_at ?? now,
          updated_at: now,
        },
        "Demo mode: Job saved in local preview state."
      );
      setSubmitting(false);
      return;
    }

    const res = await saveJobClient(job?.id ?? null, payload);
    setSubmitting(false);
    if (!res.success || !res.item) {
      setError(res.message);
      return;
    }
    onSaved(res.item, res.message);
  };

  return (
    <ModalShell
      title={job ? "Edit Job Listing" : "Add Job Listing"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
            {error}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Job Title *">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Company Name *">
            <input
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Slug (optional, auto-generated)">
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="founders-office-company"
              className={inputCls}
            />
          </Field>
          <Field label="Company Logo URL (optional)">
            <input
              type="url"
              value={companyLogo}
              onChange={(e) => setCompanyLogo(e.target.value)}
              placeholder="https://..."
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputCls}
            >
              {JOB_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Work Mode">
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className={inputCls}
            >
              {WORK_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Employment Type">
            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className={inputCls}
            >
              {EMPLOYMENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Location *">
            <input
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Bengaluru, India"
              className={inputCls}
            />
          </Field>
          <Field label="Experience Required *">
            <input
              required
              value={experienceRequired}
              onChange={(e) => setExperienceRequired(e.target.value)}
              placeholder="0–1 years"
              className={inputCls}
            />
          </Field>
          <Field label="Compensation (only if disclosed)">
            <input
              value={compensation}
              onChange={(e) => setCompensation(e.target.value)}
              placeholder="Leave blank if undisclosed"
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Application URL *">
            <input
              type="url"
              required
              value={applicationUrl}
              onChange={(e) => setApplicationUrl(e.target.value)}
              placeholder="https://company.com/careers/..."
              className={inputCls}
            />
          </Field>
          <Field label="Deadline (optional)">
            <input
              type="date"
              value={applicationDeadline}
              onChange={(e) => setApplicationDeadline(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Verification Status">
            <select
              value={verificationStatus}
              onChange={(e) => setVerificationStatus(e.target.value)}
              className={inputCls}
            >
              {VERIFICATION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.replace("_", " ")}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Role Overview *">
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputCls}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Responsibilities (one per line) *">
            <textarea
              required
              rows={4}
              value={responsibilities}
              onChange={(e) => setResponsibilities(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Requirements (one per line) *">
            <textarea
              required
              rows={4}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className={inputCls}
            />
          </Field>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-[#0F172A]">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#2563EB]"
          />
          Feature this opportunity on the homepage
        </label>

        <ModalFooter submitting={submitting} onClose={onClose} label="Save Job" />
      </form>
    </ModalShell>
  );
}

function MentorEditorModal({
  mentor,
  isDemo,
  onClose,
  onSaved,
}: {
  mentor: Mentor | null;
  isDemo: boolean;
  onClose: () => void;
  onSaved: (mentor: Mentor, message: string) => void;
}) {
  const [name, setName] = useState(mentor?.name ?? "");
  const [designation, setDesignation] = useState(mentor?.designation ?? "");
  const [company, setCompany] = useState(mentor?.company ?? "");
  const [expertise, setExpertise] = useState(
    mentor?.expertise.join(", ") ?? ""
  );
  const [biography, setBiography] = useState(mentor?.biography ?? "");
  const [profileImage, setProfileImage] = useState(mentor?.profile_image ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(mentor?.linkedin_url ?? "");
  const [approvalStatus, setApprovalStatus] = useState<string>(
    mentor?.approval_status ?? "approved"
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (isDemo) {
      onSaved(
        {
          id: mentor?.id ?? `demo-mentor-${Date.now()}`,
          name,
          designation,
          company,
          expertise: parseCommaList(expertise),
          biography,
          profile_image: profileImage || null,
          linkedin_url: linkedinUrl,
          approval_status: approvalStatus as Mentor["approval_status"],
          created_at: mentor?.created_at ?? new Date().toISOString(),
        },
        "Demo mode: Mentor saved locally."
      );
      setSubmitting(false);
      return;
    }

    const res = await saveMentorClient(mentor?.id ?? null, {
      name,
      designation,
      company,
      expertise,
      biography,
      profile_image: profileImage,
      linkedin_url: linkedinUrl,
      approval_status: approvalStatus,
    });
    setSubmitting(false);
    if (!res.success || !res.item) {
      setError(res.message);
      return;
    }
    onSaved(res.item, res.message);
  };

  return (
    <ModalShell
      title={mentor ? "Edit Mentor Profile" : "Add Mentor Profile"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
            {error}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name *">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Designation *">
            <input
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company *">
            <input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Approval Status">
            <select
              value={approvalStatus}
              onChange={(e) => setApprovalStatus(e.target.value)}
              className={inputCls}
            >
              {MENTOR_APPROVAL_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Expertise (comma-separated) *">
          <input
            required
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            placeholder="Founder's Office, Growth & GTM"
            className={inputCls}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="LinkedIn URL *">
            <input
              type="url"
              required
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Profile Image URL (optional)">
            <input
              type="url"
              value={profileImage}
              onChange={(e) => setProfileImage(e.target.value)}
              className={inputCls}
            />
          </Field>
        </div>

        <Field label="Short Biography *">
          <textarea
            required
            rows={4}
            value={biography}
            onChange={(e) => setBiography(e.target.value)}
            className={inputCls}
          />
        </Field>

        <ModalFooter
          submitting={submitting}
          onClose={onClose}
          label="Save Mentor"
        />
      </form>
    </ModalShell>
  );
}

function ResourceEditorModal({
  resource,
  isDemo,
  onClose,
  onSaved,
}: {
  resource: Resource | null;
  isDemo: boolean;
  onClose: () => void;
  onSaved: (resource: Resource, message: string) => void;
}) {
  const [title, setTitle] = useState(resource?.title ?? "");
  const [slug, setSlug] = useState(resource?.slug ?? "");
  const [category, setCategory] = useState<string>(
    resource?.category ?? RESOURCE_CATEGORIES[0]
  );
  const [excerpt, setExcerpt] = useState(resource?.excerpt ?? "");
  const [content, setContent] = useState(resource?.content ?? "");
  const [coverImage, setCoverImage] = useState(resource?.cover_image ?? "");
  const [publishedStatus, setPublishedStatus] = useState<string>(
    resource?.published_status ?? "published"
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const finalSlug = slug || slugify(title);
    if (isDemo) {
      onSaved(
        {
          id: resource?.id ?? `demo-res-${Date.now()}`,
          title,
          slug: finalSlug,
          category: category as Resource["category"],
          excerpt,
          content,
          cover_image: coverImage || null,
          published_status: publishedStatus as Resource["published_status"],
          created_at: resource?.created_at ?? new Date().toISOString(),
        },
        "Demo mode: Article saved locally."
      );
      setSubmitting(false);
      return;
    }

    const res = await saveResourceClient(resource?.id ?? null, {
      title,
      slug: finalSlug,
      category,
      excerpt,
      content,
      cover_image: coverImage,
      published_status: publishedStatus,
    });
    setSubmitting(false);
    if (!res.success || !res.item) {
      setError(res.message);
      return;
    }
    onSaved(res.item, res.message);
  };

  return (
    <ModalShell
      title={resource ? "Edit Article" : "New Career Resource"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
            {error}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Article Title *">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Slug (optional)">
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="auto-generated-from-title"
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputCls}
            >
              {RESOURCE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select
              value={publishedStatus}
              onChange={(e) => setPublishedStatus(e.target.value)}
              className={inputCls}
            >
              {PUBLISHED_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Cover Image URL (optional)">
          <input
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Short Description / Excerpt *">
          <textarea
            required
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Content (supports ## headings and - bullet lists) *">
          <textarea
            required
            rows={8}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={inputCls}
          />
        </Field>

        <ModalFooter
          submitting={submitting}
          onClose={onClose}
          label="Save Article"
        />
      </form>
    </ModalShell>
  );
}

const inputCls =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function ModalShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-heading text-xl font-bold text-[#0F172A]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ModalFooter({
  submitting,
  onClose,
  label,
}: {
  submitting: boolean;
  onClose: () => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
      <button
        type="button"
        onClick={onClose}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {submitting ? "Saving..." : label}
      </button>
    </div>
  );
}
