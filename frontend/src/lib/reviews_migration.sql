-- Run this once in Supabase SQL Editor (https://supabase.com/dashboard/project/isblaimsaznummjoudnq/sql)

create table if not exists reviews (
  id         bigint generated always as identity primary key,
  author     text    not null,
  role       text    not null default 'Client',
  quote      text    not null,
  rating     smallint not null check (rating between 1 and 5),
  badge      text    not null default 'Verified Client',
  created_at timestamptz not null default now()
);

-- Allow anyone to read reviews
alter table reviews enable row level security;

create policy "Public read reviews"
  on reviews for select
  using (true);

-- Allow anyone (anon) to insert a review
create policy "Public insert reviews"
  on reviews for insert
  with check (true);
