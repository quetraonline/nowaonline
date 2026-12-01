-- Visitor counter production-origin guard, location aggregates, and admin analytics.
-- No historical visitor rows or total counter values are deleted.

alter table public.nowa_site_daily_visits
  add column if not exists country text,
  add column if not exists region text,
  add column if not exists city text;

-- Daily visit rows are now read and written only through privileged RPC functions.
revoke all on table public.nowa_site_daily_visits from anon, authenticated;
revoke all on table public.nowa_site_visitors from anon, authenticated;

-- Disable the previous public browser-callable counter RPC.
revoke all on function public.register_nowa_site_visit_with_daily(uuid)
  from public, anon, authenticated, service_role;

create or replace function public.register_nowa_site_visit_with_daily_geo(
  p_visitor_id uuid,
  p_country text,
  p_region text,
  p_city text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  visitor_total bigint;
  today_count bigint;
  inserted_visitor uuid;
  local_today date := (now() at time zone 'Asia/Istanbul')::date;
  safe_country text := nullif(left(upper(trim(coalesce(p_country, ''))), 2), '');
  safe_region text := nullif(left(trim(coalesce(p_region, '')), 24), '');
  safe_city text := nullif(left(trim(coalesce(p_city, '')), 100), '');
begin
  if p_visitor_id is null then
    raise exception 'visitor_id is required';
  end if;

  insert into public.nowa_site_visitors (visitor_id)
  values (p_visitor_id)
  on conflict (visitor_id) do nothing
  returning visitor_id into inserted_visitor;

  if inserted_visitor is not null then
    update public.nowa_site_stats
    set total = total + 1
    where id = true;
  end if;

  insert into public.nowa_site_daily_visits (visitor_id, visit_date, country, region, city)
  values (p_visitor_id, local_today, safe_country, safe_region, safe_city)
  on conflict (visitor_id, visit_date) do update
    set country = coalesce(public.nowa_site_daily_visits.country, excluded.country),
        region = coalesce(public.nowa_site_daily_visits.region, excluded.region),
        city = coalesce(public.nowa_site_daily_visits.city, excluded.city);

  select total into visitor_total
  from public.nowa_site_stats
  where id = true;

  select count(*) into today_count
  from public.nowa_site_daily_visits
  where visit_date = local_today;

  return jsonb_build_object(
    'total', coalesce(visitor_total, 0),
    'today', coalesce(today_count, 0)
  );
end;
$function$;

revoke all on function public.register_nowa_site_visit_with_daily_geo(uuid, text, text, text)
  from public, anon, authenticated;
grant execute on function public.register_nowa_site_visit_with_daily_geo(uuid, text, text, text)
  to service_role;

create or replace function public.get_nowa_site_visit_analytics(p_days integer default 30)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  local_today date := (now() at time zone 'Asia/Istanbul')::date;
  day_count integer := greatest(7, least(coalesce(p_days, 30), 90));
  visitor_total bigint;
  today_count bigint;
  yesterday_count bigint;
  last_7_days bigint;
  last_30_days bigint;
  daily_data jsonb;
  country_data jsonb;
  city_data jsonb;
begin
  if auth.uid() is null or not exists (
    select 1 from public.nowa_admins a where a.user_id = auth.uid()
  ) then
    raise exception 'Bu istatistikleri görüntüleme yetkiniz yok.';
  end if;

  select coalesce(s.total, 0) into visitor_total
  from public.nowa_site_stats s where s.id = true;

  select count(*) into today_count from public.nowa_site_daily_visits v where v.visit_date = local_today;
  select count(*) into yesterday_count from public.nowa_site_daily_visits v where v.visit_date = local_today - 1;
  select count(*) into last_7_days from public.nowa_site_daily_visits v where v.visit_date between local_today - 6 and local_today;
  select count(*) into last_30_days from public.nowa_site_daily_visits v where v.visit_date between local_today - 29 and local_today;

  select coalesce(
    jsonb_agg(
      jsonb_build_object('date', days.day_value::date, 'visitors', coalesce(v.visitors, 0))
      order by days.day_value
    ),
    '[]'::jsonb
  ) into daily_data
  from generate_series(local_today - (day_count - 1), local_today, interval '1 day') as days(day_value)
  left join (
    select visit_date, count(*)::bigint as visitors
    from public.nowa_site_daily_visits
    where visit_date between local_today - (day_count - 1) and local_today
    group by visit_date
  ) v on v.visit_date = days.day_value::date;

  select coalesce(
    jsonb_agg(jsonb_build_object('country', x.country, 'visitors', x.visitors) order by x.visitors desc),
    '[]'::jsonb
  ) into country_data
  from (
    select country, count(distinct visitor_id)::bigint as visitors
    from public.nowa_site_daily_visits
    where visit_date between local_today - 29 and local_today and country is not null
    group by country order by count(distinct visitor_id) desc limit 10
  ) x;

  select coalesce(
    jsonb_agg(jsonb_build_object('city', x.city, 'country', x.country, 'visitors', x.visitors) order by x.visitors desc),
    '[]'::jsonb
  ) into city_data
  from (
    select city, country, count(distinct visitor_id)::bigint as visitors
    from public.nowa_site_daily_visits
    where visit_date between local_today - 29 and local_today and city is not null
    group by city, country order by count(distinct visitor_id) desc limit 10
  ) x;

  return jsonb_build_object(
    'total', coalesce(visitor_total, 0),
    'today', coalesce(today_count, 0),
    'yesterday', coalesce(yesterday_count, 0),
    'last_7_days', coalesce(last_7_days, 0),
    'last_30_days', coalesce(last_30_days, 0),
    'daily', coalesce(daily_data, '[]'::jsonb),
    'countries', coalesce(country_data, '[]'::jsonb),
    'cities', coalesce(city_data, '[]'::jsonb),
    'location_tracking_since', local_today
  );
end;
$function$;

revoke all on function public.get_nowa_site_visit_analytics(integer) from public, anon;
grant execute on function public.get_nowa_site_visit_analytics(integer) to authenticated;
