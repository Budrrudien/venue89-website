-- Run once in Supabase > SQL Editor
create table public.photos (
  id bigint generated always as identity primary key,
  path text not null unique,
  caption text check (char_length(caption) <= 120),
  created_at timestamptz not null default now()
);
create table public.admins (user_id uuid primary key references auth.users on delete cascade);

alter table public.photos enable row level security;
alter table public.admins enable row level security;

revoke all on public.photos, public.admins from anon, authenticated;
grant select on public.photos to anon, authenticated;
grant insert, delete on public.photos to authenticated;
grant select on public.admins to authenticated;

create policy "see own admin row" on public.admins for select to authenticated
  using (user_id = auth.uid());
create policy "anyone views" on public.photos for select using (true);
create policy "admin adds" on public.photos for insert to authenticated
  with check (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "admin deletes" on public.photos for delete to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 5242880, array['image/jpeg','image/png','image/webp']);

create policy "admin manages gallery files" on storage.objects for all to authenticated
  using (bucket_id = 'gallery' and exists (select 1 from public.admins where user_id = auth.uid()))
  with check (bucket_id = 'gallery' and exists (select 1 from public.admins where user_id = auth.uid()));
