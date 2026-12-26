import { NextResponse } from "next/server";
import { getAuthenticatedOwner } from "@/lib/auth";
import { destroyVideo } from "@/lib/cloudinary";
import { videoPatchSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = videoPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid metadata." },
      { status: 400 },
    );
  }

  const { data, error } = await owner.supabase
    .from("videos")
    .update(parsed.data)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ video: data });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const { data: video, error: fetchError } = await owner.supabase
    .from("videos")
    .select("media_public_id")
    .eq("id", id)
    .single();

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 404 });
  }

  const { error: deleteError } = await owner.supabase
    .from("videos")
    .delete()
    .eq("id", id);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  let warning: string | null = null;
  try {
    await destroyVideo(video.media_public_id);
  } catch {
    warning =
      "The database record was deleted, but the Cloudinary asset cleanup failed.";
  }

  return NextResponse.json({ success: true, warning });
}
