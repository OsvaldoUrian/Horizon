# Cluegg: Crack the Egg

> *"Every shell holds a secret. Every clue leads to the truth."*

Cluegg adalah platform belajar digital interaktif untuk **pelajar SMP, SMA, dan mahasiswa**. Konsep Fisika, Matematika, dan Informatika disajikan sebagai **kasus detektif**: pemain membaca briefing, bereksperimen dengan simulasi di Tempat Kejadian Perkara (TKP), menyusun deduksi, lalu membuktikan pemahamannya di ruang sidang. Setiap kasus yang terpecahkan membuat telurnya retak dan membuka rumus "rahasia" di dalamnya.

Dibuat untuk lomba **Horizon 2026 · Web Development**, tema **CRACK THE EGG**.

| | |
|---|---|
| **Nama kelompok** | VibeCoders |
| **Website** | https://cluegg.vercel.app |
| **Akun demo juri** | Email: `admindemo@gmail.com` · Kata sandi: `akundemo` |
| **Laporan pengujian** | [PENGUJIAN.md](PENGUJIAN.md) |

---

## Latar belakang

Hasil PISA 2022 menunjukkan sebagian besar siswa Indonesia usia 15 tahun belum mencapai kemampuan minimum di matematika dan sains. Konsep abstrak sulit dipahami kalau hanya dibaca. Cluegg membuat siswa **melihat dan mencoba** konsep itu sendiri, sejalan dengan **SDG 4: Pendidikan Berkualitas**. Angka dan sumbernya ada di bagian *Dampak* pada beranda.

## Tujuan

1. Membantu pelajar memahami konsep abstrak lewat visualisasi dan simulasi yang bisa dicoba sendiri.
2. Mengajak pemain menemukan konsep lewat petunjuk, bukan langsung menerima rumus.
3. Memberi umpan balik: pertanyaan cek pemahaman, petunjuk bertahap saat jawaban salah, dan tes akhir di setiap kasus.
4. Mendukung SDG 4 dengan media belajar gratis yang bisa dibuka dari browser, di HP maupun laptop.

## Cara penggunaan

1. Buka https://cluegg.vercel.app.
2. Pilih cara bermain:
   - **Coba demo** tanpa akun: pecahkan satu dari tiga kasus.
   - **Masuk** dengan akun demo juri di atas, atau **Daftar gratis**, untuk membuka semua kasus dan dashboard.
3. Pilih kasus Fisika, Matematika, atau Informatika.
4. Di **Briefing**, kumpulkan 3 barang bukti dengan menjawab pertanyaannya.
5. Di **TKP**, mainkan simulasi sampai 3 petunjuk terbuka.
6. Di **Deduksi**, ajukan jawaban akhir. Kalau salah, ikuti petunjuk tambahan yang muncul.
7. Di **Sidang**, jawab 3 pertanyaan untuk mendapat vonis.
8. Pantau level, misi, dan riwayat di **dashboard** (khusus pengguna yang masuk).

Akun demo dipakai bersama. Mohon jangan menghapus akun tersebut.

## Fitur website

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
2. Jalankan `supabase/schema.sql` di **SQL Editor**. Untuk database yang dibuat sebelum fitur Sidang, jalankan juga `supabase/migrasi-sidang.sql` dan `supabase/migrasi-briefing.sql`.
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

| Alat | Dipakai untuk |
|---|---|
| Claude Code (Anthropic) | Membantu menulis kode, teks, pengujian, dan dokumentasi |
| ChatGPT dan Gemini | Mengedit foto anggota tim |

Tim meninjau hasilnya dan bertanggung jawab atas isi akhir.

## Proses pengerjaan

- Versi awal website dibuat pada 27 November 2026, sebelum repositori disiapkan. Karena itu urutannya: *initial commit* kosong, lalu satu commit berisi versi awal.
- Pengembangan berikutnya dilakukan pada 27–29 November 2026 dan tercatat di riwayat commit.
- Ferdinand mengerjakan bagiannya di laptop Nevan, sehingga commit untuk bagian tersebut tercatat atas nama Nevan.

## Pembagian kerja

| Anggota | Bagian |
|---|---|
| Osvaldo Urian | Penyiapan repositori, perbaikan bug awal, menu navigasi HP, petunjuk adaptif, hosting, dan README |
| Nevan Anderton Lie | Bagian SDG 4, data tim, indikator A, B, C, akun dan dashboard, tata letak permainan, aksesibilitas |
| Ferdinand Verlandy | Evaluasi belajar: pertanyaan cek pemahaman di Briefing dan tes akhir (Sidang) |

## Tim

**Nama kelompok: VibeCoders**

| Nama | NIM | Universitas |
|---|---|---|
| Nevan Anderton Lie | 00000106618 | Universitas Multimedia Nusantara |
| Osvaldo Urian | 00000107564 | Universitas Multimedia Nusantara |
| Ferdinand Verlandy | 00000123504 | Universitas Multimedia Nusantara |
