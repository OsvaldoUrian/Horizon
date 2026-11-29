-- =========================================================
-- CLUEGG — migrasi: simpan progres Ruang Briefing ke akun
-- Jalankan SEKALI di Supabase: SQL Editor > New query > tempel > Run.
-- Aman dijalankan ulang (memakai "if not exists").
--
-- Dengan kolom ini, centang & jawaban di Ruang Briefing sama di semua
-- perangkat (HP dan laptop), dan briefing dilanjutkan dari langkah terakhir.
-- Row Level Security tabel progress tetap berlaku untuk kolom baru ini.
-- =========================================================

alter table public.progress
  add column if not exists briefing_answered smallint[] not null default '{}',  -- nomor bukti yang dijawab benar (0, 1, 2)
  add column if not exists briefing_passed   smallint[] not null default '{}',  -- langkah yang sudah dilewati
  add column if not exists briefing_step     smallint   not null default 0 check (briefing_step >= 0), -- langkah terjauh yang dibuka
  add column if not exists briefing_done     boolean    not null default false; -- briefing sudah selesai

-- Supabase perlu memuat ulang daftar kolom agar API langsung mengenali kolom baru
notify pgrst, 'reload schema';
