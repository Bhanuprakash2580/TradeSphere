import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional(),
  phone: z.string().trim().max(40).optional(),
  inquiry_type: z.enum(["sourcing", "import", "export", "general"]),
  message: z.string().trim().min(10).max(3000),
});

export const videoMetadataSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).optional(),
  is_active: z.boolean().optional(),
  is_published: z.boolean().optional(),
});

export const videoPatchSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().max(500).optional(),
  is_active: z.boolean().optional(),
  is_published: z.boolean().optional(),
});

export function validateVideoFile(file: File) {
  const allowedTypes = new Set([
    "video/mp4",
    "video/webm",
    "video/quicktime",
  ]);
  const maxSize = 100 * 1024 * 1024;

  if (!allowedTypes.has(file.type)) {
    return "Upload an MP4, WebM, or MOV video.";
  }
  if (file.size > maxSize) {
    return "Video files must be 100 MB or smaller.";
  }
  if (file.size === 0) {
    return "The selected video is empty.";
  }
  return null;
}
