export type TikTokPost = {
  id: string;
  video_id: string;
  title: string | null;
  description: string | null;
  cover_image_url: string | null;
  share_url: string;
  published_at: string | null;
  category: string | null;
};
