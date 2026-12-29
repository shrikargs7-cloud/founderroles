"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import {
  fetchAdminDashboardDataClient,
  getAdminSessionClient,
} from "@/lib/client-data";
import type { AdminDashboardData } from "@/types/database";

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [email, setEmail] = useState("admin");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const session = await getAdminSessionClient();
      if (cancelled) return;
      if (!session.isAuthenticated) {
        router.replace("/admin/login");
        return;
      }

      const res = await fetchAdminDashboardDataClient();
      if (cancelled) return;
      setData(res.data);
      setIsDemo(res.isDemo || session.isDemoSession);
      setEmail(session.email ?? "admin");
      setError(res.error ?? null);
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (loading || !data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F8FAFC] px-4">
        <div className="text-center text-sm text-slate-600">
          Checking administrator session...
        </div>
      </div>
    );
  }

  return (
    <>
      {error && (
        <div className="bg-rose-50 px-4 py-3 text-center text-sm text-rose-800">
          Error loading admin data: {error}
        </div>
      )}
      <AdminDashboard
        initialData={data}
        isDemo={isDemo}
        adminEmail={email}
      />
    </>
  );
}
