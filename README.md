# Cluegg: Crack the Egg

> *"Every shell holds a secret. Every clue leads to the truth."*

Cluegg adalah platform belajar digital interaktif untuk **pelajar SMP, SMA, dan mahasiswa**. Konsep Fisika, Matematika, dan Informatika disajikan sebagai **kasus detektif**: pemain membaca briefing, bereksperimen dengan simulasi di Tempat Kejadian Perkara (TKP), menyusun deduksi, lalu membuktikan pemahamannya di ruang sidang. Setiap kasus yang terpecahkan membuat telurnya retak dan membuka rumus "rahasia" di dalamnya.

Dibuat untuk lomba **Horizon 2026 · Web Development**, tema **CRACK THE EGG**.

| | |
|---|---|
| **Website** | *(isi link hosting di sini)* |
| **Akun demo juri** | *(isi email & kata sandi akun demo di sini)* |
| **Laporan pengujian** | [PENGUJIAN.md](PENGUJIAN.md) |

---

## Masalah yang diangkat

Hasil PISA 2022 menunjukkan sebagian besar siswa Indonesia usia 15 tahun belum mencapai kemampuan minimum di matematika dan sains. Konsep abstrak sulit dipahami kalau hanya dibaca. Cluegg membuat siswa **melihat dan mencoba** konsep itu sendiri, sejalan dengan **SDG 4: Pendidikan Berkualitas**. Angka dan sumbernya ada di bagian *Dampak* pada beranda.

## Isi website

### Tiga kasus, tiga bidang

| Berkas | Bidang | Konsep | Simulasi di TKP |
|---|---|---|---|
| #01 Misteri Tembakan Terjauh | Fisika | Gerak parabola | Atur sudut, kecepatan, dan gravitasi lokasi; cari tembakan terjauh |
| #02 Sinyal Gelombang Misterius | Matematika | Fungsi sinus y = A·sin(Bx + C) | Tiru sinyal dengan slider amplitudo, frekuensi sudut, dan fase |
| #03 Berkas Hilang di Lemari Arsip | Informatika | Binary search | Temukan berkas di 100 laci dengan langkah sesedikit mungkin |

### Alur setiap kasus

1. **Briefing**: laporan misteri + 3 barang bukti. Setiap bukti berisi satu konsep, satu percobaan kecil, dan satu pertanyaan cek pemahaman.
2. **TKP**: simulasi interaktif untuk mengumpulkan 3 petunjuk.
3. **Deduksi**: jawaban akhir. Petunjuk tambahan muncul bertahap jika jawaban salah berulang kali.
4. **Sidang**: tes akhir bergaya pengadilan berisi 3 pertanyaan, dengan vonis *Saksi Ahli*, *Saksi Terpercaya*, atau *Kesaksian Diragukan*.

### Akun dan dashboard

- **Tamu** boleh memecahkan **satu** kasus tanpa mendaftar. Progres demo ikut tersimpan saat mendaftar.
- **Member** mendapat dashboard berisi Kartu Detektif (level, pangkat, XP), kursus per bidang, misi & lencana, statistik, dan riwayat aktivitas. Progres tersinkron ke akun.
- Akun bisa dihapus kapan saja dari dashboard. Lihat [Kebijakan Privasi](privasi.html).

### Aksesibilitas

Bisa dimainkan penuh dengan keyboard. Tersedia tautan "Lewati ke konten utama", cincin fokus yang terlihat, dan kontras warna sesuai WCAG 2.1 (minimal 4,5 : 1). Tampilan menyesuaikan layar dari HP 320 px sampai monitor lebar.

## Teknologi

- **HTML, CSS, dan JavaScript murni**, tanpa framework dan tanpa proses build.
- **Supabase** untuk akun (Auth) dan database progres (PostgreSQL dengan Row Level Security: setiap akun hanya bisa membaca dan mengubah datanya sendiri).
- Font dari Google Fonts (Space Grotesk, Special Elite) dan pustaka `supabase-js` dari jsDelivr.

## Menjalankan di komputer sendiri

Website ini statis, jadi cukup disajikan dengan server lokal apa pun dari folder repo:

```bash
npx serve .
# atau
python -m http.server 8000
```

Lalu buka `http://localhost:3000` (serve) atau `http://localhost:8000` (Python).

Tanpa Supabase, kosongkan `supabaseUrl` dan `supabaseKey` di `js/config.js`. Website tetap berjalan dalam mode tamu, dan dashboard bisa dibuka sebagai pratinjau.

### Menyiapkan Supabase

1. Buat proyek di [supabase.com](https://supabase.com).
2. Jalankan `supabase/schema.sql` di **SQL Editor**. Untuk database yang dibuat sebelum fitur Sidang, jalankan juga `supabase/migrasi-sidang.sql`.
3. Isi **Project URL** dan **publishable/anon key** di `js/config.js`. Key ini aman untuk publik karena dilindungi RLS. **Jangan pernah** memasukkan `service_role`/secret key.
4. Untuk lomba, matikan verifikasi email (Authentication → Providers → Email → *Confirm email*) agar juri bisa langsung masuk.

## Struktur folder

```
index.html               Beranda untuk tamu: masalah, dampak SDG 4, cara kerja, demo, tim
masuk.html               Masuk / daftar
dashboard.html           Dashboard member
privasi.html             Kebijakan privasi
404.html                 Halaman "berkas tidak ditemukan"
kasus-*.html             Tiga halaman kasus
css/                     Tampilan (style, permainan, briefing, sidang, dashboard, aksesibilitas, ...)
js/akun.js               Login, sinkronisasi progres & sidang, aturan mode tamu
js/main.js               Telur, petunjuk, progres, pangkat
js/permainan.js          Tata letak layar permainan
js/briefing*.js          Mesin & isi Ruang Briefing per kasus
js/sidang*.js            Mesin & soal Sidang per kasus
js/parabola.js, gelombang.js, arsip.js   Simulasi TKP
supabase/                Skema database dan migrasi
PENGUJIAN.md             Laporan pengujian
CARA-PAKAI.md            Panduan tim untuk menambah kasus baru
```

## Pengujian

Ringkasan pengujian ada di [PENGUJIAN.md](PENGUJIAN.md). Isinya mencakup tampilan di banyak ukuran layar, stabilitas simulasi, kebenaran kunci jawaban (diverifikasi dengan perhitungan), keamanan data (RLS), aksesibilitas, dan daftar bug yang sudah diperbaiki. Bagian yang **belum** diuji juga dicatat dengan jujur.

## Penggunaan AI

*(Tim: tinjau dan sesuaikan kalimat ini sebelum dikumpulkan.)*
Sebagian kode, teks, dan pengujian dikembangkan dengan bantuan asisten AI (Claude Code dari Anthropic). Ide, arah desain, keputusan isi materi, dan seluruh hasil akhir ditinjau serta diuji oleh tim.

## Tim

| Nama | NIM | Universitas |
|---|---|---|
| Nevan Anderton Lie | 00000106618 | Universitas Multimedia Nusantara |
| Osvaldo Urian | 00000107564 | Universitas Multimedia Nusantara |
| Ferdinand Verlandy | 00000123504 | Universitas Multimedia Nusantara |
