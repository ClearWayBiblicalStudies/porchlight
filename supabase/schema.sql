create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, zip_code text,
  role text not null default 'Neighbor'
);
create table if not exists cases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  animal_type text not null, neighborhood text not null, zip_code text not null,
  description text not null, status text not null default 'Spotted',
  lat double precision, lng double precision,
  created_at timestamptz not null default now()
);
alter table profiles add column if not exists full_name text;
alter table profiles add column if not exists zip_code text;
alter table profiles add column if not exists role text not null default 'Neighbor';
alter table cases add column if not exists lat double precision;
alter table cases add column if not exists lng double precision;
alter table profiles enable row level security;
alter table cases enable row level security;

drop policy if exists "profiles readable" on profiles;
drop policy if exists "profiles insert own" on profiles;
drop policy if exists "profiles update own" on profiles;
drop policy if exists "cases readable" on cases;
drop policy if exists "cases insert own" on cases;
drop policy if exists "cases update owner or trapper" on cases;

create policy "profiles readable" on profiles for select using (auth.uid() = id);
create policy "profiles insert own" on profiles for insert with check (auth.uid() = id and role = 'Neighbor');
create policy "cases readable" on cases for select using (auth.role() = 'authenticated');
create policy "cases insert own" on cases for insert with check (auth.uid() = user_id);
create policy "cases update owner or trapper" on cases for update using (
  auth.uid() = user_id or exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'Verified Trapper')
);
