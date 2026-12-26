create extension if not exists "pgcrypto";

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 120),
  description text check (description is null or char_length(description) <= 500),
  media_public_id text not null,
  video_url text not null,
  thumbnail_url text,
  display_order integer not null default 0
    constraint videos_display_order_key unique deferrable initially immediate,
  is_active boolean not null default true,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 254),
  company text check (company is null or char_length(company) <= 150),
  phone text check (phone is null or char_length(phone) <= 40),
  inquiry_type text not null check (
    inquiry_type in ('sourcing', 'import', 'export', 'general')
  ),
  message text not null check (
    char_length(message) between 10 and 3000
  ),
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger videos_set_updated_at
before update on public.videos
for each row execute procedure public.set_updated_at();

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner',
    false
  );
$$;

create or replace function public.reorder_videos(video_ids uuid[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  position_index integer;
begin
  if not public.is_owner() then
    raise exception 'owner authorization required';
  end if;

  if video_ids is null or array_length(video_ids, 1) is null then
    raise exception 'video ids are required';
  end if;

  if (
    select count(*)
    from unnest(video_ids) as requested_id(id)
  ) <> (
    select count(distinct requested_id.id)
    from unnest(video_ids) as requested_id(id)
  ) then
    raise exception 'video ids must be unique';
  end if;

  if (
    select count(*)
    from public.videos
    where id = any(video_ids)
  ) <> array_length(video_ids, 1) then
    raise exception 'one or more video ids were not found';
  end if;

  for position_index in 1 .. array_length(video_ids, 1) loop
    update public.videos
    set display_order = position_index - 1
    where id = video_ids[position_index];
  end loop;
end;
$$;

alter table public.videos enable row level security;
alter table public.inquiries enable row level security;

create policy "Published videos are public"
on public.videos for select
to anon, authenticated
using (is_active = true and is_published = true);

create policy "Owner can read all videos"
on public.videos for select
to authenticated
using (public.is_owner());

create policy "Owner can insert videos"
on public.videos for insert
to authenticated
with check (public.is_owner());

create policy "Owner can update videos"
on public.videos for update
to authenticated
using (public.is_owner())
with check (public.is_owner());

create policy "Owner can delete videos"
on public.videos for delete
to authenticated
using (public.is_owner());

create policy "Visitors can submit inquiries"
on public.inquiries for insert
to anon, authenticated
with check (true);

create policy "Owner can read inquiries"
on public.inquiries for select
to authenticated
using (public.is_owner());

create policy "Owner can manage inquiries"
on public.inquiries for all
to authenticated
using (public.is_owner())
with check (public.is_owner());

revoke all on function public.reorder_videos(uuid[]) from public, anon;
grant execute on function public.reorder_videos(uuid[]) to authenticated;
