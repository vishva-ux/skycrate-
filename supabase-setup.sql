create table if not exists public.files (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  size bigint,
  type text,
  path text not null,
  created_at timestamptz default now()
);

create table if not exists public.folders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  created_at timestamptz default now()
);

alter table public.files enable row level security;
alter table public.folders enable row level security;

create policy "Users can view own files" on public.files
  for select using (auth.uid() = user_id);

create policy "Users can insert own files" on public.files
  for insert with check (auth.uid() = user_id);

create policy "Users can delete own files" on public.files
  for delete using (auth.uid() = user_id);

create policy "Users can view own folders" on public.folders
  for select using (auth.uid() = user_id);

create policy "Users can insert own folders" on public.folders
  for insert with check (auth.uid() = user_id);

create policy "Users can delete own folders" on public.folders
  for delete using (auth.uid() = user_id);