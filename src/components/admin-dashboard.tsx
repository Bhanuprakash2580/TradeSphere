"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { VideoRecord } from "@/lib/types";

type Props = {
  initialVideos: VideoRecord[];
};

type Status = {
  kind: "idle" | "success" | "error";
  message: string;
};

export function AdminDashboard({ initialVideos }: Props) {
  const router = useRouter();
  const [videos, setVideos] = useState(initialVideos);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({
    kind: "idle",
    message: "",
  });

  function showStatus(kind: Status["kind"], message: string) {
    setStatus({ kind, message });
  }

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUploading(true);
    showStatus("idle", "");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/admin/videos", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as {
        video?: VideoRecord;
        error?: string;
      };
      if (!response.ok || !result.video) {
        throw new Error(result.error ?? "Upload failed.");
      }
      setVideos((items) => [...items, result.video as VideoRecord]);
      form.reset();
      showStatus("success", "Video uploaded.");
    } catch (error) {
      showStatus(
        "error",
        error instanceof Error ? error.message : "Upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  async function patchVideo(
    id: string,
    patch: Partial<VideoRecord>,
  ): Promise<void> {
    setBusyId(id);
    showStatus("idle", "");
    try {
      const response = await fetch(`/api/admin/videos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const result = (await response.json()) as {
        video?: VideoRecord;
        error?: string;
      };
      if (!response.ok || !result.video) {
        throw new Error(result.error ?? "Update failed.");
      }
      setVideos((items) =>
        items.map((video) => (video.id === id ? result.video! : video)),
      );
      showStatus("success", "Video updated.");
    } catch (error) {
      showStatus(
        "error",
        error instanceof Error ? error.message : "Update failed.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function replaceVideo(id: string, file: File) {
    setBusyId(id);
    showStatus("idle", "");
    const formData = new FormData();
    formData.set("file", file);

    try {
      const response = await fetch(`/api/admin/videos/${id}/replace`, {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as {
        video?: VideoRecord;
        warning?: string;
        error?: string;
      };
      if (!response.ok || !result.video) {
        throw new Error(result.error ?? "Replacement failed.");
      }
      setVideos((items) =>
        items.map((video) => (video.id === id ? result.video! : video)),
      );
      showStatus(
        result.warning ? "error" : "success",
        result.warning ?? "Replacement published.",
      );
    } catch (error) {
      showStatus(
        "error",
        error instanceof Error ? error.message : "Replacement failed.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function deleteVideo(id: string) {
    if (!window.confirm("Delete this video and its Cloudinary asset?")) {
      return;
    }
    setBusyId(id);
    showStatus("idle", "");
    try {
      const response = await fetch(`/api/admin/videos/${id}`, {
        method: "DELETE",
      });
      const result = (await response.json()) as {
        warning?: string;
        error?: string;
      };
      if (!response.ok) {
        throw new Error(result.error ?? "Delete failed.");
      }
      setVideos((items) => items.filter((video) => video.id !== id));
      showStatus(
        result.warning ? "error" : "success",
        result.warning ?? "Video deleted.",
      );
    } catch (error) {
      showStatus(
        "error",
        error instanceof Error ? error.message : "Delete failed.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function moveVideo(id: string, direction: -1 | 1) {
    const currentIndex = videos.findIndex((video) => video.id === id);
    const nextIndex = currentIndex + direction;
    if (nextIndex < 0 || nextIndex >= videos.length) return;

    const previous = videos;
    const reordered = [...videos];
    [reordered[currentIndex], reordered[nextIndex]] = [
      reordered[nextIndex],
      reordered[currentIndex],
    ];
    setVideos(reordered);
    showStatus("idle", "");

    try {
      const response = await fetch("/api/admin/videos/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: reordered.map((video) => video.id) }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? "Reorder failed.");
      }
      showStatus("success", "Video order saved.");
    } catch (error) {
      setVideos(previous);
      showStatus(
        "error",
        error instanceof Error ? error.message : "Reorder failed.",
      );
    }
  }

  async function signOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="eyebrow">Private owner console</p>
          <h1>Homepage videos</h1>
        </div>
        <button className="admin-link" type="button" onClick={signOut}>
          Sign out
        </button>
      </header>

      {status.message && (
        <p
          className={
            status.kind === "error" ? "admin-status error" : "admin-status"
          }
          role="status"
        >
          {status.message}
        </p>
      )}

      <section className="admin-upload">
        <div>
          <h2>Upload a video</h2>
          <p>MP4, WebM, or MOV. Maximum 100 MB.</p>
        </div>
        <form onSubmit={handleUpload}>
          <label>
            <span>Title</span>
            <input name="title" required minLength={2} maxLength={120} />
          </label>
          <label>
            <span>Description <small>(optional)</small></span>
            <input name="description" maxLength={500} />
          </label>
          <label>
            <span>Video file</span>
            <input
              name="file"
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              required
            />
          </label>
          <label className="admin-check">
            <input name="is_published" type="checkbox" value="true" />
            <span>Publish immediately</span>
          </label>
          <button
            className="button button-primary"
            type="submit"
            disabled={uploading}
          >
            {uploading ? "Uploading…" : "Upload video"}
          </button>
        </form>
      </section>

      <section className="admin-list">
        <div className="admin-list-heading">
          <h2>Video library</h2>
          <span>{videos.length} item{videos.length === 1 ? "" : "s"}</span>
        </div>
        {videos.length === 0 ? (
          <div className="admin-empty">
            <h3>No videos yet</h3>
            <p>Upload the first published video to activate the homepage hero.</p>
          </div>
        ) : (
          videos.map((video, index) => (
            <article className="admin-video-card" key={video.id}>
              <div className="admin-preview">
                <video
                  src={video.video_url}
                  poster={video.thumbnail_url ?? undefined}
                  muted
                  preload="metadata"
                  controls
                />
              </div>
              <div className="admin-video-details">
                <div>
                  <span>#{String(index + 1).padStart(2, "0")}</span>
                  <h3>{video.title}</h3>
                  {video.description && <p>{video.description}</p>}
                </div>
                <div className="admin-toggles">
                  <button
                    type="button"
                    disabled={busyId === video.id}
                    onClick={() =>
                      patchVideo(video.id, {
                        is_published: !video.is_published,
                      })
                    }
                  >
                    {video.is_published ? "Published" : "Draft"}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === video.id}
                    onClick={() =>
                      patchVideo(video.id, { is_active: !video.is_active })
                    }
                  >
                    {video.is_active ? "Active" : "Inactive"}
                  </button>
                </div>
                <div className="admin-actions">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveVideo(video.id, -1)}
                  >
                    Move up
                  </button>
                  <button
                    type="button"
                    disabled={index === videos.length - 1}
                    onClick={() => moveVideo(video.id, 1)}
                  >
                    Move down
                  </button>
                  <label>
                    <span>Replace video</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      disabled={busyId === video.id}
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) void replaceVideo(video.id, file);
                      }}
                    />
                  </label>
                  <button
                    className="danger"
                    type="button"
                    disabled={busyId === video.id}
                    onClick={() => void deleteVideo(video.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
