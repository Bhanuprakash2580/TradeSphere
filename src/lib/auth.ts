import { redirect } from "next/navigation";
import { getPublicEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAuthenticatedOwner() {
  const env = getPublicEnv();
  if (!env.configured) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const role = user.app_metadata?.role;
  const ownerEmail = process.env.OWNER_EMAIL;
  const emailMatches =
    Boolean(ownerEmail) &&
    user.email?.toLowerCase() === ownerEmail?.toLowerCase();

  if (role !== "owner" && !emailMatches) {
    return null;
  }

  return { supabase, user };
}

export async function requireOwner() {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    redirect("/admin/login");
  }
  return owner;
}
