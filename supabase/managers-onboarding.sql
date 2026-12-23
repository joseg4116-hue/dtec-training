-- Managers: new hire onboarding (2026-12-23). Safe to re-run.
-- New hire data sits in its own schema that the API can't reach. The only way in is
-- onb_call(), and it needs a key the app server makes from the manager password.
create schema if not exists onboarding;
revoke all on schema onboarding from public, anon, authenticated;

create table if not exists onboarding.access (
  id       int primary key default 1 check (id = 1),
  key_hash text,          -- set the first time a manager logs in
  docs_key text           -- unlocks the encrypted forms in data/onboarding-docs
);
insert into onboarding.access (id) values (1) on conflict do nothing;

create table if not exists onboarding.hires (
  id          uuid primary key default gen_random_uuid(),
  info        jsonb not null default '{}',
  items       jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  created_by  text,
  updated_at  timestamptz not null default now(),
  finished_at timestamptz
);
alter table onboarding.access enable row level security;
alter table onboarding.hires  enable row level security;

create or replace function public.onb_call(p_key text, p_action text, p_id uuid default null, p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  h   text := encode(sha256(convert_to(coalesce(p_key, ''), 'utf8')), 'hex');
  cur text;
  r   onboarding.hires;
begin
  if length(coalesce(p_key, '')) <> 64 then return jsonb_build_object('error', 'denied'); end if;
  if p_action = 'claim' then
    update onboarding.access set key_hash = h where id = 1 and key_hash is null;
  end if;
  select key_hash into cur from onboarding.access where id = 1;
  if cur is null or cur <> h then return jsonb_build_object('error', 'denied'); end if;

  case p_action
    when 'claim' then return jsonb_build_object('ok', true);
    when 'docs_key' then
      return (select jsonb_build_object('key', docs_key) from onboarding.access where id = 1);
    when 'list' then
      return jsonb_build_object('hires', coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from onboarding.hires x), '[]'));
    when 'create' then
      insert into onboarding.hires (info, items, created_by)
      values (coalesce(p_data->'info', '{}'), coalesce(p_data->'items', '{}'), p_data->>'by') returning * into r;
    when 'get' then
      select * into r from onboarding.hires where id = p_id;
    when 'info' then
      update onboarding.hires set info = info || coalesce(p_data->'info', '{}'), updated_at = now() where id = p_id returning * into r;
    when 'item' then  -- one box at a time, so two managers never overwrite each other
      update onboarding.hires
         set items = items || jsonb_build_object(p_data->>'key', coalesce(items->(p_data->>'key'), '{}') || (p_data->'patch') || jsonb_build_object('by', p_data->>'by', 'at', now())),
             updated_at = now()
       where id = p_id returning * into r;
    when 'finish' then
      update onboarding.hires set finished_at = case when (p_data->>'finished')::boolean then now() end, updated_at = now() where id = p_id returning * into r;
    when 'delete' then
      delete from onboarding.hires where id = p_id;
      return jsonb_build_object('ok', true);
    else return jsonb_build_object('error', 'unknown action');
  end case;
  if r.id is null then return jsonb_build_object('error', 'not found'); end if;
  return jsonb_build_object('hire', to_jsonb(r));
end $$;
revoke all on function public.onb_call(text, text, uuid, jsonb) from public;
grant execute on function public.onb_call(text, text, uuid, jsonb) to anon;
