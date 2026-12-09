-- Ejecutar en Supabase SQL Editor.
create table if not exists public.tiktok_posts (
  id uuid primary key default gen_random_uuid(),
  video_id text not null unique,
  title text,
  description text,
  cover_image_url text,
  share_url text not null,
  published_at timestamptz,
  category text,
  is_published boolean not null default true,
  source text not null default 'tiktok',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tiktok_posts_published_at_idx
  on public.tiktok_posts (published_at desc);

alter table public.tiktok_posts enable row level security;

drop policy if exists "Public can read published TikTok posts" on public.tiktok_posts;
create policy "Public can read published TikTok posts"
  on public.tiktok_posts for select
  using (is_published = true);

-- No se habilitan permisos públicos de INSERT/UPDATE/DELETE.
-- La sincronización deberá escribir usando una Edge Function o servidor
-- con SUPABASE_SERVICE_ROLE_KEY guardada solo como variable secreta.
