import { NextResponse } from "next/server";
import { getAuthenticatedOwner } from "@/lib/auth";

export async function POST(request: Request) {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const ids = body.ids;
  if (
    !Array.isArray(ids) ||
    ids.length === 0 ||
    ids.some((id) => typeof id !== "string")
  ) {
    return NextResponse.json(
      { error: "A non-empty array of video IDs is required." },
      { status: 400 },
    );
  }

  const { error } = await owner.supabase.rpc("reorder_videos", {
    video_ids: ids,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
