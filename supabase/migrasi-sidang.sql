-- =========================================================
-- CLUEGG — migrasi: simpan hasil Sidang ke akun
-- Jalankan SEKALI di Supabase: SQL Editor > New query > tempel > Run.
-- Aman dijalankan ulang (memakai "if not exists").
--
-- Menambah kolom hasil sidang ke tabel progress yang sudah ada.
-- Row Level Security tabel progress tetap berlaku untuk kolom baru ini,
-- jadi setiap akun tetap hanya bisa membaca dan mengubah datanya sendiri.
-- =========================================================

alter table public.progress
  add column if not exists court_best     smallint    check (court_best >= 0),
  add column if not exists court_last     smallint    check (court_last >= 0),
  add column if not exists court_total    smallint    check (court_total > 0),
  add column if not exists court_attempts integer     check (court_attempts >= 0),
  add column if not exists court_at       timestamptz;

-- Supabase perlu memuat ulang daftar kolom agar API langsung mengenali kolom baru
notify pgrst, 'reload schema';
