-- Lughati: cloud progress for anonymous learners.
-- Run once in Supabase Dashboard > SQL Editor.
-- Enable Authentication > Providers > Anonymous Sign-Ins in the dashboard.

create table if not exists public.learning_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  module text not null check (module in ('mufradat', 'nahwu', 'shorof', 'kalimat')),
  lesson_id text not null,
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0),
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  constraint learning_attempts_score_lte_total check (score <= total_questions)
);

create index if not exists learning_attempts_user_created_idx
  on public.learning_attempts (user_id, created_at desc);
create index if not exists learning_attempts_user_module_idx
  on public.learning_attempts (user_id, module);

alter table public.learning_attempts enable row level security;

-- Drop policies first so this script can safely be re-run during setup.
drop policy if exists "Users can read their own attempts" on public.learning_attempts;
drop policy if exists "Users can insert their own attempts" on public.learning_attempts;
drop policy if exists "Users can delete their own attempts" on public.learning_attempts;

create policy "Users can read their own attempts"
  on public.learning_attempts for select to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own attempts"
  on public.learning_attempts for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users can delete their own attempts"
  on public.learning_attempts for delete to authenticated
  using (auth.uid() = user_id);

grant select, insert, delete on public.learning_attempts to authenticated;
