export function getPublicEnv() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      configured: false as const,
      error:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    };
  }

  return {
    configured: true as const,
    supabaseUrl,
    supabaseAnonKey,
  };
}

export function getServerEnv() {
  const publicEnv = getPublicEnv();
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!publicEnv.configured) {
    return publicEnv;
  }

  if (!cloudName || !apiKey || !apiSecret) {
    return {
      configured: false as const,
      error:
        "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
    };
  }

  return {
    configured: true as const,
    supabaseUrl: publicEnv.supabaseUrl,
    supabaseAnonKey: publicEnv.supabaseAnonKey,
    cloudName,
    apiKey,
    apiSecret,
    ownerEmail: process.env.OWNER_EMAIL,
  };
}
