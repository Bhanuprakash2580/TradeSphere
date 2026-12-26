import { NextResponse } from "next/server";
import { getAuthenticatedOwner } from "@/lib/auth";
import { destroyVideo, uploadVideo } from "@/lib/cloudinary";
import { validateVideoFile, videoMetadataSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET() {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await owner.supabase
    .from("videos")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ videos: data ?? [] });
}

export async function POST(request: Request) {
  const owner = await getAuthenticatedOwner();
  if (!owner) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const title = form.get("title");
  const description = form.get("description");
  const isPublished = form.get("is_published") === "true";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A video file is required." }, { status: 400 });
  }

  const fileError = validateVideoFile(file);
  if (fileError) {
    return NextResponse.json({ error: fileError }, { status: 400 });
  }

  const parsed = videoMetadataSchema.safeParse({
    title,
    description: description || undefined,
    is_active: true,
    is_published: isPublished,
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid video metadata." },
      { status: 400 },
    );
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
    .insert({
      ...parsed.data,
      media_public_id: uploaded.public_id,
      video_url: uploaded.secure_url,
      display_order: 2147483647,
    })
    .select("*")
    .single();

  if (error) {
    let warning: string | null = null;
    try {
      await destroyVideo(uploaded.public_id);
    } catch {
      warning =
        "The database insert failed and the Cloudinary upload cleanup also failed.";
    }
    return NextResponse.json(
      { error: error.message, warning },
      { status: 500 },
    );
  }

  return NextResponse.json({ video: data }, { status: 201 });
}
