alter table public.nowa_site_settings
  add column if not exists update_countdown_finished_text text not null default 'GÜNCELLEME ZAMANI GELDİ',
  add column if not exists update_countdown_link_title text,
  add column if not exists update_countdown_link_url text;
