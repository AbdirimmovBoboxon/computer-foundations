-- Computer Science Foundation test platformasi
-- Supabase Dashboard -> SQL Editor -> New query -> ushbu faylni ishga tushiring.
-- Bu sxema o'quvchilarni ism bilan kiritadi; ustoz esa Supabase Auth orqali login qiladi.

create extension if not exists pgcrypto;

create table if not exists public.teacher_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  attempt_key uuid not null unique,
  student_name text not null check (char_length(student_name) between 3 and 100),
  group_name text,
  quiz_id text not null,
  quiz_title text not null,
  total_questions integer not null check (total_questions > 0),
  max_points numeric(8,2) not null check (max_points > 0),
  started_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.attempt_events (
  id bigint generated always as identity primary key,
  attempt_key uuid not null references public.attempts(attempt_key) on delete cascade,
  event_type text not null check (event_type in ('progress','submitted','graded')),
  progress integer,
  auto_score numeric(8,2),
  auto_max numeric(8,2),
  pending_points numeric(8,2),
  manual_score numeric(8,2),
  elapsed_seconds integer,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists attempts_started_at_idx on public.attempts(started_at desc);
create index if not exists attempts_student_name_idx on public.attempts(student_name);
create index if not exists attempt_events_attempt_key_idx on public.attempt_events(attempt_key, created_at desc);

alter table public.teacher_users enable row level security;
alter table public.attempts enable row level security;
alter table public.attempt_events enable row level security;

create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.teacher_users t
    where t.user_id = auth.uid()
  );
$$;

grant usage on schema public to anon, authenticated;
grant execute on function public.is_teacher() to authenticated;

grant insert on public.attempts to anon;
grant insert on public.attempt_events to anon;
grant select on public.attempts to authenticated;
grant select, insert on public.attempt_events to authenticated;
grant select on public.teacher_users to authenticated;

-- O'quvchilar faqat yangi urinish boshlashi va o'z urinishiga oid progress/topshirish voqeasini yuborishi mumkin.
-- Ular attempts yoki attempt_events jadvalidan hech qanday natijani o'qiy olmaydi.
drop policy if exists "students can start an attempt" on public.attempts;
create policy "students can start an attempt"
on public.attempts for insert to anon
with check (
  char_length(student_name) between 3 and 100
  and char_length(quiz_id) between 1 and 100
  and char_length(quiz_title) between 1 and 200
);

drop policy if exists "students can record progress and submit" on public.attempt_events;
create policy "students can record progress and submit"
on public.attempt_events for insert to anon
with check (event_type in ('progress','submitted'));

-- Ustoz roliga ega akkauntlar barcha natijalarni ko'ra oladi.
drop policy if exists "teachers can read attempts" on public.attempts;
create policy "teachers can read attempts"
on public.attempts for select to authenticated
using (public.is_teacher());

drop policy if exists "teachers can read attempt events" on public.attempt_events;
create policy "teachers can read attempt events"
on public.attempt_events for select to authenticated
using (public.is_teacher());

drop policy if exists "teachers can save manual grades" on public.attempt_events;
create policy "teachers can save manual grades"
on public.attempt_events for insert to authenticated
with check (event_type = 'graded' and public.is_teacher());

drop policy if exists "teachers can read own teacher profile" on public.teacher_users;
create policy "teachers can read own teacher profile"
on public.teacher_users for select to authenticated
using (user_id = auth.uid());

-- 1) Avval Supabase Dashboard -> Authentication -> Users orqali ustoz foydalanuvchisini yarating.
-- 2) Quyidagi qatorni email manzilingizga moslab ishga tushiring:
-- insert into public.teacher_users (user_id, display_name)
-- select id, 'Ustoz' from auth.users where email = 'ustoz@example.com'
-- on conflict (user_id) do nothing;
