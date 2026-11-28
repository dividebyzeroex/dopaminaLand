-- Tráfego automatizado (navegador sem tela) sai dos relatórios, sem apagar o dado:
-- as linhas vão para tabelas de arquivo (reversível com INSERT ... SELECT de volta).
create table if not exists public.sessions_automated (like public.sessions including defaults);
create table if not exists public.intent_events_automated (like public.intent_events including defaults);
alter table public.sessions_automated enable row level security;
alter table public.intent_events_automated enable row level security;

insert into public.intent_events_automated
select e.* from public.intent_events e
where e.session_id in (
  select session_id from public.sessions
  where device_info->>'browser_name' ilike '%headless%' or device_info->>'userAgent' ilike '%headless%'
);

insert into public.sessions_automated
select s.* from public.sessions s
where s.device_info->>'browser_name' ilike '%headless%' or s.device_info->>'userAgent' ilike '%headless%';

-- ON DELETE CASCADE remove também os eventos já copiados.
delete from public.sessions
where device_info->>'browser_name' ilike '%headless%' or device_info->>'userAgent' ilike '%headless%';
