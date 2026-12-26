export type VideoRecord = {
  id: string;
  title: string;
  description: string | null;
  media_public_id: string;
  video_url: string;
  thumbnail_url: string | null;
  display_order: number;
  is_active: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type InquiryInput = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  inquiry_type: "sourcing" | "import" | "export" | "general";
  message: string;
};
