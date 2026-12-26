import { v2 as cloudinary } from "cloudinary";
import { getServerEnv } from "@/lib/env";

export function getCloudinary() {
  const env = getServerEnv();
  if (!env.configured) {
    throw new Error(env.error);
  }

  cloudinary.config({
    cloud_name: env.cloudName,
    api_key: env.apiKey,
    api_secret: env.apiSecret,
    secure: true,
  });

  return cloudinary;
}

export async function uploadVideo(buffer: Buffer) {
  const cloudinaryClient = getCloudinary();

  return new Promise<{ public_id: string; secure_url: string }>(
    (resolve, reject) => {
      const stream = cloudinaryClient.uploader.upload_stream(
        {
          resource_type: "video",
          folder: "import-export/homepage-videos",
          overwrite: false,
          invalidate: true,
        },
        (error, result) => {
          if (error || !result) {
            reject(error ?? new Error("Cloudinary upload failed."));
            return;
          }
          resolve({
            public_id: result.public_id,
            secure_url: result.secure_url,
          });
        },
      );
      stream.end(buffer);
    },
  );
}

export async function destroyVideo(publicId: string) {
  const cloudinaryClient = getCloudinary();
  await cloudinaryClient.uploader.destroy(publicId, {
    resource_type: "video",
    invalidate: true,
  });
}
