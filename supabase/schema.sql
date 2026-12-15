-- =====================================================================
-- Ósemka – baza danych Supabase
-- Uruchom w Supabase: SQL Editor → New query → wklej całość → Run.
-- Skrypt można uruchomić ponownie (jest idempotentny).
-- =====================================================================

-- ---------- Plany ----------------------------------------------------
-- free  = Darmowy: 2 działy (Liczby i działania, Procenty), ciekawostka dnia, zapis postępów
-- start = Start:   wszystkie 8 działów (lekcje, quizy, trening z podpowiedziami), panel postępów
-- full  = Pełny:   wszystko ze Startu + próbne egzaminy, korepetytor (zadania domowe,
--                  przypomnienia) i cotygodniowy raport e-mail dla rodzica
do $$ begin
  create type public.plan_t as enum ('free','start','full');
exception when duplicate_object then null; end $$;

-- ---------- Profil ucznia ---------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text,
  full_name    text not null default '',
  plan         public.plan_t not null default 'free',
  plan_until   date,                       -- do kiedy plan jest ważny (null = bez limitu)
  report_to    text,                       -- adres rodzica do raportów
  report_freq  text not null default 'week' check (report_freq in ('week','day','off')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profil: odczyt własny" on public.profiles;
create policy "profil: odczyt własny" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "profil: edycja własna" on public.profiles;
create policy "profil: edycja własna" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Uczeń może zmienić TYLKO imię i częstotliwość raportu.
-- Planu, daty ważności i adresu rodzica nie zmieni z przeglądarki –
-- robi to wyłącznie serwer (webhook płatności) albo administrator.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, report_freq) on public.profiles to authenticated;

-- ---------- Nowe konto = plan Darmowy ---------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, report_to, plan)
  values (
    new.id,
    new.email,
    coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), split_part(new.email, '@', 1)),
    nullif(trim(new.raw_user_meta_data->>'parent_email'), ''),
    'free'                                   -- rejestracja ZAWSZE daje plan Darmowy
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Postępy ucznia (cały stan aplikacji jako JSON) ------------
create table if not exists public.progress (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "postępy: odczyt własny" on public.progress;
create policy "postępy: odczyt własny" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "postępy: zapis własny" on public.progress;
create policy "postępy: zapis własny" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "postępy: zmiana własna" on public.progress;
create policy "postępy: zmiana własna" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update on public.progress to authenticated;

-- ---------- Płatności (zapisuje tylko serwer) --------------------------
create table if not exists public.payments (
  id          text primary key,              -- id sesji Stripe Checkout
  user_id     uuid not null references auth.users(id) on delete cascade,
  plan        public.plan_t not null,
  amount      integer not null,              -- w groszach
  currency    text not null default 'pln',
  status      text not null,
  created_at  timestamptz not null default now()
);
alter table public.payments enable row level security;
drop policy if exists "płatności: odczyt własny" on public.payments;
create policy "płatności: odczyt własny" on public.payments
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.payments from anon, authenticated;
grant select on public.payments to authenticated;

-- ---------- Wysłane raporty (zapisuje tylko serwer) --------------------
create table if not exists public.reports (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  period     text not null,
  sent_to    text not null,
  sent_at    timestamptz not null default now()
);
alter table public.reports enable row level security;
drop policy if exists "raporty: odczyt własny" on public.reports;
create policy "raporty: odczyt własny" on public.reports
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.reports from anon, authenticated;
grant select on public.reports to authenticated;

-- ---------- updated_at -------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ---------- Dostęp osobno do każdego przedmiotu (mat / pol / ang) ----------
create table if not exists public.access (
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null check (subject in ('mat','pol','ang')),
  plan public.plan_t not null,
  until date,                                  -- null = bez limitu
  created_at timestamptz not null default now(),
  primary key (user_id, subject)
);
alter table public.access enable row level security;
create policy "access: read own" on public.access for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.access from anon, authenticated;   -- dostęp nadaje tylko webhook Stripe
grant select on public.access to authenticated;
alter table public.payments add column if not exists subject text;
