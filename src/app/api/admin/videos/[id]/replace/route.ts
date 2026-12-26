import { NextResponse } from "next/server";
import { getAuthenticatedOwner } from "@/lib/auth";
import { destroyVideo, uploadVideo } from "@/lib/cloudinary";
import { validateVideoFile } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const form = await request.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A replacement video is required." }, { status: 400 });
  }
  const fileError = validateVideoFile(file);
  if (fileError) {
    return NextResponse.json({ error: fileError }, { status: 400 });
  }

  const { data: oldVideo, error: fetchError } = await owner.supabase
    .from("videos")
    .select("media_public_id")
    .eq("id", id)
    .single();

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 404 });
  }

  let uploaded: Awaited<ReturnType<typeof uploadVideo>>;
  try {
    uploaded = await uploadVideo(Buffer.from(await file.arrayBuffer()));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Cloudinary upload failed.",
      },
      { status: 502 },
    );
  }

  const { data, error } = await owner.supabase
    .from("videos")
    .update({
      media_public_id: uploaded.public_id,
      video_url: uploaded.secure_url,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    let warning: string | null = null;
    try {
      await destroyVideo(uploaded.public_id);
    } catch {
      warning =
        "The database update failed and the replacement upload cleanup also failed.";
    }
    return NextResponse.json(
      { error: error.message, warning },
      { status: 500 },
    );
  }

  let warning: string | null = null;
  try {
    await destroyVideo(oldVideo.media_public_id);
  } catch {
    warning =
      "The replacement is published, but the previous Cloudinary asset cleanup failed.";
  }

  return NextResponse.json({ video: data, warning });
}
