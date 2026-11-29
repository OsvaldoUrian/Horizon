# Laporan Pengujian Cluegg

Dokumen ini mencatat pengujian yang **benar-benar dilakukan** selama pengembangan (27–28 November 2026),
termasuk bug yang ditemukan dan perbaikannya. Bagian terakhir mencatat apa yang **belum** diuji.

## Lingkungan pengujian

| Hal | Keterangan |
|---|---|
| Browser | Browser berbasis Chromium, dengan emulasi ukuran layar (viewport) |
| Server | Server statis lokal (`http://localhost:5173`) |
| Database | Project Supabase milik tim (tabel `profiles`, `progress`, RLS aktif) |
| Cara | Interaksi otomatis (skrip yang mengklik, menggeser slider, dan mengukur posisi elemen), tombol keyboard sungguhan, dan pengecekan visual lewat tangkapan layar. Pengujian dibantu AI (Claude) dan diperiksa oleh tim. |
| Login asli | Daftar, masuk, sinkronisasi, keluar–masuk lagi dicoba langsung oleh anggota tim dengan akunnya sendiri |

## 1. Tampilan responsif

| Ukuran layar | Halaman yang dicek | Hasil |
|---|---|---|
| 320 × 568 (HP kecil) | Beranda, masuk, privasi, dashboard, 3 kasus | ✅ Tidak ada elemen keluar layar; halaman kasus pas satu layar |
| 375 × 667 (HP) | Semua halaman | ✅ |
| 667 × 375 (HP miring) | Halaman kasus | ✅ Simulasi di kiri, panel di kanan |
| 1280 × 720 | Semua halaman | ✅ |
| 1440 × 900 | Halaman kasus, masuk | ✅ |
| 1912 × 945 dan 1920 × 1080 | Halaman kasus, masuk | ✅ |

Halaman kasus (layar permainan) diukur: tinggi dokumen = tinggi layar di semua ukuran di atas, artinya tidak ada scroll halaman.

| Tata letak | Cara | Hasil |
|---|---|---|
| Header selebar layar | Posisi logo & tombol di 7 halaman (375–1920 px) | ✅ Logo di pojok kiri (16–40 px dari tepi), tombol di pojok kanan, header tidak meluber |
| Dashboard dengan sidebar | 375×667, 768×1024, 1024×768, 1520×940, 1920×1080 (mode pratinjau, data contoh) | ✅ ≥ 1024 px: sidebar tetap di kiri, konten mengisi sisa layar; < 1024 px: header atas + menu ☰; tidak ada yang meluber |
| Ikon detektif di dashboard | 320, 375, 768, 1100, 1880 px (mode pratinjau, data contoh) | ✅ 13 ikon SVG buatan sendiri tampil semua (tidak ada `<use>` yang rusak), kaca pembesar tetap di dalam Kartu Detektif, tidak ada yang meluber |
| Dashboard setelah dirombak (Kartu Detektif kertas, cap tinta) | 320, 375, 768, 1024, 1280, 1440, 1920 px (mode pratinjau, data contoh) | ✅ Tidak ada yang meluber atau bisa digeser ke samping; cap tidak menimpa teks; tautan 3 kasus dan tombol "Lanjutkan" tetap benar; scrollspy menyala sesuai bagian; semua jarak kelipatan 4 px; tanpa emoji dan tanpa error console |
| Menu aktif di sidebar | Klik kelima menu & gulir halaman | ✅ Menu yang sesuai menyala, termasuk "Akun" saat halaman mentok di bawah |
| Kartu Detektif & statistik | 375×812, 768×1024, 1024×768, 1280×720, 1440×900, 1883×950 dengan data contoh (2 kasus terpecahkan) | ✅ XP 190 sesuai rumus, jalur pangkat menandai Inspektur; kartu 2 kolom di ≥ 1240 px dan bertumpuk di bawahnya; tidak ada yang meluber |

## 2. Stabilitas simulasi (anti-getar)

Masalah awal: saat slider kasus gelombang digeser, layar "bergetar". Pengukuran menemukan slider C
berubah posisi/lebar **27 kali** (lebar 176–264 px) karena lebar kolom mengikuti panjang teks status.

| Uji | Cara | Hasil setelah perbaikan |
|---|---|---|
| Kasus gelombang | Semua **288 kombinasi** slider A × B × C, diukur di 1280×720, 1440×900, 1912×945, 375×667, 320×568 | ✅ Posisi & lebar ketiga slider tetap, ukuran grafik tetap, **0** event resize, tidak ada teks status terpotong |
| Kasus parabola | Sudut 5°–85°, kecepatan 10–30 m/s, 3 gravitasi, 3 tembakan | ✅ Tidak ada elemen yang bergeser; grafik tetap 856 × 283 px (1280×720) |
| Kasus arsip | 8 tebakan laci, tombol "tandai tengah", acak ulang | ✅ Papan laci tetap berukuran sama |

## 3. Kebenaran logika permainan

| Uji | Hasil |
|---|---|
| Skor kecocokan gelombang: setiap langkah slider ke arah jawaban | ✅ 732 dari 732 langkah menaikkan skor; 100% hanya pada jawaban yang benar |
| Indikator A, B, C | ✅ Menampilkan Pas / terlalu besar / terlalu kecil tanpa angka jawaban |
| Kasus arsip dengan strategi tengah | ✅ Berkas ditemukan ≤ 7 langkah; petunjuk "Detektif Kilat" terbuka |
| Pop-up "Rahasia di dalam cangkang" | ✅ Muncul saat kasus terpecahkan, bisa ditutup (tombol "Keliling TKP lagi", Esc) dan dibuka lagi lewat tombol 🥚 |

## 4. Ruang Briefing (materi sebelum TKP)

Ketiga kasus dimainkan dari laporan misteri sampai masuk TKP, termasuk mencoba jawaban salah.

| Kasus | Yang diperiksa | Hasil |
|---|---|---|
| Fisika | Sudut 70°, v = 20 m/s → mendatar 6,8 m/s, naik 18,8 m/s | ✅ Sesuai 20·cos 70° dan 20·sin 70° |
| Fisika | Lemparan 10 m/s: Bumi 2,0 s, Bulan 12,3 s | ✅ Sesuai rumus t = 2v/g |
| Fisika | Kalkulator jarak 15 m/s × 3 s | ✅ 45 m |
| Fisika | Soal bukti 3: kecepatan awal 3× → jarak 9× (5 × 1 = 5 m vs 15 × 3 = 45 m) | ✅ Sesuai R = v²·sin(2θ)/g (rasio 9,000); v 2× → 4×, g 2× → ½ juga dicek |
| Matematika | Bukti A: y = A · sin(x) untuk A = 0,5–3 | ✅ Puncak = A dan lembah = −A; lingkaran berjari-jari A; soal 2,5 · sin(x) → 2,5 |
| Matematika | Bukti B: periode y = sin(Bx) untuk B = 0,5; 1; 2; 3; 4 | ✅ T = 4π, 2π, π, 2π/3, π/2 (dicek: sin 4x berulang tiap π/2, tidak tiap π/4) |
| Matematika | Bukti C: y = sin(x + C) untuk C = −π … π | ✅ Puncak di x = π/2 − C; C positif ke kiri, negatif ke kanan; soal sin(x − π/4) → kanan π/4 (puncak 3π/4) |
| Matematika | Kartu Rumus A/B/C di akhir briefing | ✅ Tampil di 1366×768 tanpa luber; label TKP kini "B · Frekuensi sudut" |
| Informatika | Coret berkas ≤ 19 di rak urut vs acak | ✅ Rak urut tercoret rapi di satu sisi, rak acak tersebar |
| Informatika | 16 laci dibagi dua | ✅ Tepat 4 langkah |
| Informatika | Contoh dibulatkan ke atas: 40 laci | ✅ 40 → 20 → 10 → 5 → 3 → 2 → 1 = 6 langkah |
| Semua | Jawaban salah → penjelasan; jawaban benar → bukti berikutnya terbuka | ✅ |
| Semua | Masuk TKP → ukuran canvas | ✅ Ukuran tampilan = ukuran gambar canvas (mis. 982 × 463) |
| Semua | Membuka kasus (dari beranda/dashboard atau muat ulang) | ✅ Selalu mulai di Ruang Briefing |
| Semua | Briefing belum pernah dibaca, termasuk akun lama yang kasusnya sudah terpecahkan | ✅ TKP, Deduksi, Sidang terkunci; tidak ada tombol "Lewati ke TKP" |
| Semua | Briefing sudah dibaca | ✅ Tombol "Lewati ke TKP" muncul dan TKP/Deduksi terbuka; Sidang terbuka jika kasus juga terpecahkan |
| Semua | Akun lama menyelesaikan briefing | ✅ TKP, Deduksi, dan Sidang langsung terbuka |
| Semua | Kartu bukti mengisi layar tanpa isi meluber: 3 kasus × 3 bukti × 7 ukuran layar (1280×720, 1366×768, 1440×900, 1536×864, 1600×850, 1686×927, 1920×1080), diukur **sebelum dan sesudah** menjawab | ✅ 63 dari 63 tanpa luber setelah teks baru dipadatkan (sempat meluber 7–110 px setelah menjawab; diperbaiki); Kartu Rumus Matematika juga muat |

**Audit keselarasan briefing ↔ sidang (29 Nov).** Setiap soal sidang dipetakan ke materi yang mengajarkannya,
yaitu bukti di briefing atau rahasia yang terbuka saat kasus terpecahkan:

| Kasus | Soal sidang | Diajarkan di |
|---|---|---|
| Fisika | 20° ↔ 70° jarak sama | Rahasia kasus (pasangan sudut 30° & 60°, sin 2θ) |
| Fisika | Kecepatan 2× → jarak 4× | **Baru:** Bukti 3 (kecepatan berpengaruh dua kali; soal 3× → 9×) |
| Fisika | Gravitasi 2× → jarak ½ | Bukti 2 (waktu = 2 × naik ÷ g) + rahasia kasus (g di penyebut) |
| Matematika | Puncak, periode, fase | **Baru:** Bukti A, B, C |
| Informatika | Tebak di tengah | Bukti 3 + rahasia kasus |
| Informatika | 500 laci → 9 langkah | Bukti 3 (**baru:** bulatkan ke atas, contoh 40 laci) + rahasia kasus (⌈log₂ n⌉) |
| Informatika | Data tidak terurut | Bukti 1 |

Briefing Matematika dirombak setelah pengujian oleh tim: briefing lama hanya mengajarkan dasar sinus,
padahal sidang menguji A, B, dan C. Sekarang setiap soal sidang punya bukti yang mengajarkannya, dengan angka
contoh yang berbeda dari soal sidang dan dari jawaban TKP.

## 4b. Sidang (tes akhir setelah kasus terpecahkan)

Kunci jawaban diverifikasi dengan perhitungan sebelum dipasang: sin 40° = sin 140° = 0,6428 (20° & 70° sama jauh);
jarak ×4 saat kecepatan ×2; jarak ×½ saat gravitasi ×2; puncak 3·sin(x) = 3; sin(2x) berulang setiap π;
dan simulasi binary search pada semua nomor: tebakan terburuk 100 laci = 7, 500 laci = 9, 1.000 laci = 10.

| Uji | Hasil |
|---|---|
| Pop-up rahasia → "Maju ke Sidang" → layar sidang | ✅ Penanda tahap menjadi 4 langkah, Sidang aktif |
| Urutan pilihan jawaban | ✅ Diacak tiap pertanyaan (jawaban benar muncul di posisi berbeda-beda); pengacakan juga diterapkan di briefing |
| Jawaban salah | ✅ Cap "KEBERATAN!", jawaban benar ditandai, penjelasan tampil |
| Vonis 3/3, 2/3, 0/3 | ✅ Saksi Ahli / Saksi Terpercaya / Kesaksian Diragukan (+ tombol buka briefing) |
| Penyimpanan | ✅ `cluegg-quiz-v1` menyimpan nilai terbaik, terakhir, dan jumlah percobaan; nilai terbaik tidak turun |
| Ketiga kasus dengan kunci jawaban | ✅ Semua "DITERIMA", vonis Saksi Ahli, halaman pas satu layar |
| HP 375×667 | ✅ Pertanyaan + pilihan muat tanpa gulir; setelah menjawab, hasil otomatis tergulir ke tampilan |
| Dashboard | ✅ XP 390/390 (termasuk 90 XP sidang), lencana 7/7 dengan misi "Saksi Ahli", skor sidang di kursus & tabel, riwayat "Bersaksi di sidang" |
| Tata letak sidang di 1893×935 | ✅ Panel "Berkas Persidangan" di kanan (status tiap pertanyaan + bukti kunci dari rahasia kasus), tokoh yang sedang bicara menyala, isi tidak meluber; di bawah 1100 px panel disembunyikan |

### XP dan pop-up XP

Tabel XP (satu sumber di `js/main.js`, dipakai juga oleh dashboard): bukti briefing +10, petunjuk +10, kasus terpecahkan +50,
bonus tanpa salah deduksi +20, kesaksian sidang +10 (hanya jika melampaui nilai terbaik). Maksimal 480 XP (3 kasus × 160).

| Uji | Hasil |
|---|---|
| Briefing: jawaban salah lalu benar | ✅ Tidak ada XP saat salah; "+10 XP · Barang bukti #1 terkumpul" saat benar; tidak diberikan dua kali |
| TKP Fisika: tembakan pertama, sudut 30° & 60°, planet lain | ✅ Tiga pop-up "+10 XP · Petunjuk ditemukan: …" |
| Deduksi benar tanpa salah | ✅ "+50 XP · Kasus terpecahkan" lalu "+20 XP · Bonus deduksi sempurna" |
| Sidang dengan rekor lama 1/3 | ✅ Jawaban benar pertama (menyamai rekor) tanpa XP, jawaban benar kedua "+10 XP · Kesaksian diterima di sidang" |
| Dashboard | ✅ Total & rincian cocok dengan tabel (contoh: Briefing 50 + Petunjuk 40 + Kasus 70 + Sidang 20 = 180/480); rincian 2 kolom di HP tanpa luber |

| Tokoh saksi | ✅ Orang acak (pelajar/mahasiswa) setiap masuk sidang, ukuran sama dengan jaksa |
| Briefing & Sidang tanpa emoji (unslop) | ✅ Tidak ada emoji yang tampil di briefing, sidang, maupun penanda tahap (diperiksa otomatis di 1366 & 375 px); rail memakai ikon garis & nomor bukti; tokoh sidang berupa siluet kertas SVG (jaksa, hakim, saksi acak); tidak ada glow; tidak meluber, halaman pas satu layar |
| Beranda tamu (unslop) di 320, 375, 1440 px | ✅ Tanpa emoji & badge; tombol sudut 10 px tanpa glow; label tidak kapital; telur & catatan rumus tidak bergerak terus (telur bergoyang hanya saat disorot); contoh Kartu Detektif tampil; tidak meluber; tombol TKP tidak berubah; tanpa error console |

### Navigasi tahap (Briefing · TKP · Deduksi · Sidang)

Penanda tahap di bilah atas sekarang sekaligus tombol untuk berpindah tahap, sehingga tombol "Sidang"/"Briefing" terpisah dihapus.

| Uji | Hasil |
|---|---|
| Briefing belum selesai | ✅ TKP, Deduksi, Sidang terkunci (🔒) |
| Klik Briefing ↔ TKP | ✅ Berpindah, ukuran canvas simulasi kembali benar |
| Klik Deduksi sebelum kasus terpecahkan | ✅ Panel deduksi dibuka dan disorot, fokus ke isian pertama |
| Klik Deduksi setelah terpecahkan | ✅ Pop-up rahasia terbuka lagi |
| Sidang sebelum / sesudah kasus terpecahkan | ✅ Terkunci / bisa dibuka; dari sidang ke TKP, Briefing, Deduksi semuanya benar |
| 320, 375, 768, 1280, 1893 px (3 kasus) | ✅ Bilah tidak meluber, tombol lama tidak tampil, halaman pas satu layar; di ≤600 px judul disembunyikan dan tahap tampil sebagai nomor bulat 30×30 px |

## 5. Akun, keamanan data, dan mode tamu

| Uji | Hasil |
|---|---|
| Menambah data progres **tanpa login** ke database | ✅ Ditolak (`new row violates row-level security policy`) |
| Memanggil fungsi hapus akun **tanpa login** | ✅ Ditolak (`permission denied`) |
| Publishable key dari website | ✅ Diterima, hanya bisa mengakses sesuai RLS |
| Verifikasi email dimatikan | ✅ `mailer_autoconfirm = true` |
| Daftar, masuk, progres tersinkron, keluar lalu masuk lagi | ✅ Dicoba langsung oleh anggota tim |
| Tamu memecahkan 1 kasus → buka kasus lain | ✅ Layar "Berkas ini masih tersegel"; kartu di beranda terkunci |
| Tamu menyelesaikan demo | ✅ Ajakan "Daftar & simpan hasil" muncul di pop-up rahasia |
| Halaman kasus tidak punya jalan pintas ke kasus lain | ✅ Tidak ada link ke halaman kasus lain (dicek di desktop & HP) |
| Sinkronisasi hasil Sidang (uji dengan Supabase tiruan di Node) | ✅ Nilai terbaik & jumlah percobaan diambil yang terbesar, nilai terakhir dari yang terbaru; hasil sidang langsung dikirim setelah vonis |
| Kolom sidang belum dibuat di database | ✅ Progres biasa tetap terkirim tanpa nilai sidang (tidak ikut gagal), muncul peringatan di console |
| Keluar akun | ✅ Progres, nilai sidang, dan status briefing di browser terhapus semua |
| Progres briefing di dua perangkat (simulasi laptop + HP, Supabase tiruan) | ✅ Bukti yang dijawab di laptop muncul di HP; HP melanjutkan ke bukti 2, laptop ikut maju saat dibuka lagi; petunjuk di akun tidak tertimpa |
| Halaman kasus dibuka langsung di perangkat baru | ✅ Progres akun ditarik dulu; pengiriman menunggu tarikan selesai; halaman dimuat ulang sekali bila ada progres baru (maksimal sekali per 15 detik) |
| Kolom briefing belum dibuat di database | ✅ Tidak error; progres briefing hanya di browser, progres kasus tetap terkirim |
| Melanjutkan briefing | ✅ Dibuka di langkah terjauh yang pernah dibuka (dijepit ke langkah yang boleh dibuka); briefing yang sudah selesai dibuka dari laporan misteri dengan tombol "Lewati ke TKP" |

## 6. Aksesibilitas

Kontras warna diukur dengan rumus WCAG 2.1 (minimal 4,5 : 1 untuk teks biasa).

| Pasangan warna | Kontras | Status |
|---|---|---|
| Teks utama di latar gelap | 16,31 : 1 | ✅ |
| Teks redup di latar gelap / panel / kotak | 8,06 / 7,45 / 6,69 : 1 | ✅ |
| Teks tinta / tinta lembut di kertas | 12,84 / 5,22 : 1 | ✅ |
| Oranye di kertas | 2,08 → **5,08** : 1 | ❌ → ✅ diperbaiki |
| Hijau di kertas | 2,86 → **5,52** : 1 | ❌ → ✅ diperbaiki |
| Merah di kertas | 3,54 → **5,47** : 1 | ⚠️ → ✅ diperbaiki |

| Uji keyboard (tombol sungguhan) | Hasil |
|---|---|
| Tab pertama | ✅ Muncul tautan "Lewati ke konten utama" |
| Urutan fokus di halaman kasus | ✅ Logis: logo → masuk → daftar → kembali → misteri → langkah briefing → tombol mulai |
| Cincin fokus | ✅ Terlihat di semua elemen yang dilewati |
| Menyelesaikan 1 barang bukti hanya dengan keyboard | ✅ Enter, Tab, panah untuk slider, Enter untuk menjawab |
| Tab Masuk/Daftar (diuji lewat skrip) | ✅ Panah kiri/kanan berpindah tab; form tersembunyi ditandai `inert` sehingga tidak bisa di-Tab |

## 7. Bug yang ditemukan & diperbaiki

| Bug | Penyebab | Perbaikan |
|---|---|---|
| Skor kecocokan turun walau slider mendekati jawaban | Skor dihitung dari selisih seluruh gelombang | Skor = rata-rata kedekatan tiap slider |
| Layar bergetar saat slider melewati nilai benar | Label status beda tinggi 2 px | Tinggi tetap untuk teks yang berubah |
| Slider bergeser/memanjang saat di-drag | Lebar kolom mengikuti panjang teks | Kolom dikunci sama lebar |
| Panel menumpuk dan papan laci meluber di HP | Aturan CSS desktop mengalahkan aturan HP | Selector diperbaiki, panel bisa dilipat |
| Pop-up rahasia langsung tergulir ke bawah di HP | Fokus otomatis menggulir isi | Fokus tanpa menggulir, mulai dari atas |
| Sisa notifikasi terlihat di tepi atas | Hanya digeser sejauh tinggi dirinya | Digeser penuh + transparan |
| Kartu masuk/daftar melompat, teks kiri ikut turun | Tinggi berubah seketika, rata tengah | Animasi tinggi, rata atas |
| Footer naik-turun saat ganti tab masuk/daftar | Tinggi halaman berbeda | Area form minimal setinggi layar |
| Telur menampilkan garis retak sebelum retak | Sambungan dua potongan gambar | Potongan atas sedikit tumpang-tindih |
| Membuka kasus terkunci tercatat sebagai "dibuka" | Waktu dicatat sebelum cek kunci | Dicatat hanya jika tidak terkunci |
| Laci tetap menyala setelah berkas ditemukan | Rentang tidak diperbarui | Semua laci selain jawaban diredupkan |
| Kartu briefing menyisakan banyak ruang kosong | Isi menempel di atas kartu | Panel percobaan mengisi tinggi kartu, teks di tengah, ukuran menyesuaikan tinggi layar |
| Baris "Memecahkan…" di Aktivitas terakhir tidak terbaca | Nama class `solved` bentrok dengan gaya pop-up rahasia | Class diganti `ev-solved` / `ev-opened` |
| Tombol "Kembali ke lab" ambigu | Kata "lab" tidak sesuai alur | Diganti "Keliling TKP lagi" |
| Pertanyaan sidang naik setelah dijawab | Kotak hasil yang tersembunyi tetap dihitung sebagai elemen terakhir, sehingga isi turun ke bawah lalu naik ke tengah saat hasil muncul | Saat tanya-jawab isi rata atas; posisi pertanyaan sama sebelum & sesudah menjawab (diukur di 375, 1280, 1820 px) |
| Memilih kasus langsung membuka TKP tanpa briefing | Briefing dianggap selesai bila kasus pernah terpecahkan, dan kasus yang briefing-nya selesai dibuka di TKP | Briefing selesai hanya jika benar-benar dibaca; kasus selalu dibuka dari briefing; Sidang juga terkunci sampai briefing selesai |
| Semua langkah briefing sudah tercentang saat baru dibuka | Status "sudah pernah selesai" dipakai sekaligus untuk membuka langkah dan mencentangnya | Dipisah: yang pernah selesai boleh membuka semua langkah, tetapi centang hanya muncul untuk bukti yang dijawab atau langkah yang dilewati di kunjungan ini; label rail tidak lagi tertimpa centang |
| Centang dan jawaban hijau briefing hilang saat kasus dibuka lagi | Progres per bukti hanya disimpan di memori halaman | Disimpan per kasus di browser (`cluegg-briefing-steps-v1`); tetap ada setelah muat ulang dan saat kembali dari TKP, dihapus saat keluar akun |
| Progress bar kursus di dashboard tidak bergerak selama briefing | Bar hanya menghitung petunjuk TKP, lalu langsung 100% saat terpecahkan | Bar naik per tahap: bukti briefing 10% x 3, petunjuk 15% x 3, terpecahkan 15%, sidang 10%; persen dan tahap saat ini ditampilkan (diuji 0 → 10 → 30 → 60 → 75 → 90 → 100%) |
| Akun dihapus di perangkat A, perangkat B masih bisa membuka dashboard | Sesi hanya dibaca dari browser (`getSession`) tanpa dicek ke server; token tetap berlaku sampai kedaluwarsa | Sesi dicek ke server (`getUser`) saat halaman dibuka, saat tab aktif lagi, dan tiap 2 menit; bila akun tidak ada, keluar otomatis + data browser dihapus + pesan di halaman masuk. Gangguan jaringan tidak membuat keluar (diuji 5 skenario dengan Supabase tiruan) |
| Tamu melihat "Demo selesai" padahal masih ada Sidang | Ajakan daftar dipasang di pop-up rahasia (setelah TKP) | Ajakan dipindah ke kartu vonis sidang khusus tamu, dengan tombol "Daftar & simpan hasil"; member tidak melihatnya. Kartu vonis diringkas (titik kemajuan dihapus, ikon disembunyikan di layar ≤ 800 px): muat tanpa gulir di 1366×768, 1536×864, 1920×1080 |
| Nilai sidang hilang setelah keluar atau di perangkat lain | Nilai sidang hanya disimpan di browser dan dihapus saat keluar | Nilai sidang ikut disimpan ke akun (kolom baru `court_*`, lihat `supabase/migrasi-sidang.sql`) |
| Perangkat bersama: pengguna berikutnya bisa melewati briefing | Status briefing tidak dihapus saat keluar | Dihapus bersama progres saat keluar |
| Info "hanya satu kasus" tidak terlihat di HP | Bilah Mode demo terpotong | Teks pendek "Mode demo · 1 kasus gratis" di layar kecil |
| Slider tampil polos tanpa kenop di sebagian browser (ditemukan di website online) | Slider memakai tampilan bawaan browser (hanya `accent-color`), yang bisa berubah karena tema sistem atau ekstensi | Slider diberi gaya sendiri: jalur 6 px, bagian terlewati kuning, kenop bulat kuning; tinggi tetap 24 px sehingga tata letak tidak bergeser (dicek di briefing & TKP) |
| Beranda bisa digeser ke samping 16 px di layar 320 px | Cap "TERPECAHKAN" yang masih tersembunyi diperbesar 1,8x dan melewati tepi layar | Bagian kasus memotong luapan horizontal (`overflow-x: clip`); lebar halaman kembali 320 px |

## 8. Console

Tidak ada error JavaScript di semua halaman. Bagian Tim hanya memuat foto yang sudah ada,
sehingga tidak ada lagi error 404 untuk foto anggota yang belum diunggah.

## 9. Website setelah di-hosting

Diuji pada 29 November 2026 di https://cluegg.vercel.app sebagai tamu, memakai browser berbasis Chromium
dengan bantuan AI (Claude).

| Uji | Hasil |
|---|---|
| File halaman, CSS, JavaScript, gambar, dan SQL yang tersaji dibandingkan dengan branch `main` (commit `500b1cd`) | ✅ Sama |
| Beranda di 1280 px dan 375 px | ✅ Gambar dan font termuat, tidak meluber |
| Kasus Informatika dari Briefing sampai Sidang | ✅ Selesai, vonis Saksi Ahli |
| Membuka kasus lain setelah demo dipakai | ✅ Terkunci |
| Dashboard tanpa login | ✅ Dialihkan ke halaman masuk |
| Alamat yang tidak ada | ✅ Halaman 404 tampil |

## Belum diuji

Dicatat jujur agar tim tahu apa yang masih perlu dicek:

- **HP asli** (Android/iOS): baru diuji lewat emulasi ukuran layar.
- **Browser lain**: Firefox dan Safari belum dicoba.
- **Pembaca layar** (NVDA/VoiceOver): belum dicoba langsung.
- **Uji coba ke siswa** (dampak belajar): belum dilakukan.
- **Login di website online** (daftar, masuk, akun demo, sinkronisasi): belum dicatat hasilnya.
