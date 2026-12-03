-- Run this entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.rides (
  id uuid primary key default gen_random_uuid(),
  rider_id uuid not null references auth.users(id) on delete cascade,
  pickup text not null check (char_length(trim(pickup)) > 0),
  dropoff text not null check (char_length(trim(dropoff)) > 0),
  ride_type text not null check (ride_type in ('Economy', 'Comfort', 'XL')),
  status text not null default 'requested'
    check (status in ('requested', 'accepted', 'ongoing', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists rides_rider_id_created_at_idx
  on public.rides (rider_id, created_at desc);

-- Enable RLS as defense-in-depth. The starter backend uses its server-only
-- service_role key after verifying the user's access token.
alter table public.rides enable row level security;

-- Optional policies for future direct client access using the anon key.
drop policy if exists "Riders can read their own rides" on public.rides;
create policy "Riders can read their own rides"
  on public.rides for select
  using (auth.uid() = rider_id);

drop policy if exists "Riders can create their own rides" on public.rides;
create policy "Riders can create their own rides"
  on public.rides for insert
  with check (auth.uid() = rider_id);

drop policy if exists "Riders can cancel their own requested rides" on public.rides;
create policy "Riders can cancel their own requested rides"
  on public.rides for update
  using (auth.uid() = rider_id and status = 'requested')
  with check (auth.uid() = rider_id and status = 'cancelled');
