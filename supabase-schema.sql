create table public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  headline text not null check (char_length(btrim(headline)) between 1 and 120),
  bio text not null check (char_length(btrim(bio)) between 1 and 1200),
  location text not null default '' check (char_length(location) <= 120),
  website_url text not null default '' check (
    char_length(website_url) <= 300
    and (website_url = '' or website_url ~* '^https?://')
  ),
  theme text not null default 'aurora' check (theme in ('aurora', 'ember', 'mono')),
  projects jsonb not null default '[]'::jsonb check (
    jsonb_typeof(projects) = 'array'
    and jsonb_array_length(projects) <= 6
    and pg_column_size(projects) <= 12000
  ),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.portfolios enable row level security;

revoke all on public.portfolios from anon, authenticated;
grant select (id, name, headline, bio, location, website_url, theme, projects, published, created_at, updated_at)
  on public.portfolios to anon;
grant select on public.portfolios to authenticated;
grant insert, update, delete on public.portfolios to authenticated;

create policy "Published portfolios are publicly readable"
  on public.portfolios for select
  to anon, authenticated
  using (published = true);

create policy "Owners can read their portfolios"
  on public.portfolios for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Owners can create their portfolio"
  on public.portfolios for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Owners can update their portfolio"
  on public.portfolios for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Owners can delete their portfolio"
  on public.portfolios for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create function public.set_portfolio_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger portfolios_updated_at
  before update on public.portfolios
  for each row execute function public.set_portfolio_updated_at();
