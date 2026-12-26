import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { VideoRecord } from "@/lib/types";

export async function getPublicVideos(): Promise<{
  videos: VideoRecord[];
  error: string | null;
}> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .eq("is_active", true)
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error) {
      return { videos: [], error: error.message };
    }

    return { videos: (data ?? []) as VideoRecord[], error: null };
  } catch (error) {
    return {
      videos: [],
      error:
        error instanceof Error ? error.message : "Unable to load videos.",
    };
  }
}
