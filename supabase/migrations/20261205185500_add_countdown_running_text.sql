alter table public.nowa_site_settings
  add column if not exists update_countdown_running_text text not null default 'GÜNCELLEME BAŞLADI - Server: Offline';
