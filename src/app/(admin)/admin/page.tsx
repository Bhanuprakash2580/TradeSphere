import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";
import { requireOwner } from "@/lib/auth";
import type { VideoRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Video Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const owner = await requireOwner();
  const { data, error } = await owner.supabase
    .from("videos")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return <AdminDashboard initialVideos={(data ?? []) as VideoRecord[]} />;
}
