-- Lock quiz results and turn on login/lesson tracking (2026-12-23). Safe to re-run.
-- Part 1 can run any time. Part 2 only after the app version that uses these functions is live.
-- Needs managers-onboarding.sql first.

-- ── Part 1: the only ways in ────────────────────────────────────────────────
-- Trainings one person has passed.
create or replace function public.crew_passed(p_email text)
returns setof text language sql stable security definer set search_path = '' as $$
  select distinct module_id from public.quiz_results where name = p_email and passed;
$$;

-- Leaderboard rows: a name to show, never an email.
create or replace function public.crew_scores(p_since timestamptz, p_me text)
returns table (person bigint, display text, me boolean, module_id text, score int, total int, passed boolean, taken_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select dense_rank() over (order by e),
         initcap(array_to_string((regexp_split_to_array(btrim(regexp_replace(split_part(e, '@', 1), '[0-9._+\s-]+', ' ', 'g')), ' '))[1:2], ' ')),
         e = lower(btrim(p_me)), q.module_id, q.score, q.total, q.passed, q.taken_at
    from public.quiz_results q, lower(btrim(q.name)) e
   where q.taken_at >= p_since and e <> '';
$$;

-- One row per visit or lesson. Later heartbeats only move it forward, and only for the same person.
create or replace function public.track_event(p jsonb)
returns void language sql security definer set search_path = '' as $$
  insert into public.training_events as t (session_id, email, event_type, module_id, lang, started_at, last_seen_at, duration_seconds, slides_viewed, total_slides)
  values (p->>'session_id', p->>'email', p->>'event_type', p->>'module_id', p->>'lang', (p->>'started_at')::timestamptz, now(),
          coalesce((p->>'duration_seconds')::int, 0), (p->>'slides_viewed')::int, (p->>'total_slides')::int)
  on conflict (session_id) do update
     set last_seen_at = now(),
         duration_seconds = greatest(t.duration_seconds, excluded.duration_seconds),
         slides_viewed = greatest(t.slides_viewed, excluded.slides_viewed),
         total_slides = coalesce(excluded.total_slides, t.total_slides)
   where t.email = excluded.email;
$$;

-- Everything, for the results dashboard. Same key as the managers' section.
create or replace function public.admin_rows(p_key text, p_what text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if public.onb_call(p_key, 'check')->>'error' is distinct from 'unknown action' then return jsonb_build_object('error', 'denied'); end if;
  if p_what = 'results' then
    return jsonb_build_object('rows', coalesce((select jsonb_agg(to_jsonb(q) order by q.taken_at desc) from public.quiz_results q), '[]'));
  end if;
  return jsonb_build_object('rows', coalesce((select jsonb_agg(to_jsonb(t) order by t.started_at desc) from (select * from public.training_events order by started_at desc limit 10000) t), '[]'));
end $$;

grant execute on function public.crew_passed(text), public.crew_scores(timestamptz, text), public.track_event(jsonb), public.admin_rows(text, text) to anon;
notify pgrst, 'reload schema';

-- ── Part 2: lock the table. Quizzes can still add a result; nothing can read or change them directly. ──
alter table public.quiz_results enable row level security;
drop policy if exists "app can add a result" on public.quiz_results;
create policy "app can add a result" on public.quiz_results for insert to anon
  with check (score between 0 and total and total between 1 and 500 and length(name) <= 200);
