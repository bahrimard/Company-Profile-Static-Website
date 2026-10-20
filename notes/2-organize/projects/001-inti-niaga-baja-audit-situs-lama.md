# 001 — Audit & Pendataan Situs Lama

- **Situs:** https://niagabajacipacung.com/
- **Tanggal crawl:** 2026-10-19 (otomatis, hanya baca; tidak ada file yang diunduh)
- **Metode:** HTTP GET halaman publik + HEAD untuk ukuran gambar. `robots.txt` dan `sitemap.xml` → **404** (tidak ada).
- **Hosting terdeteksi:** Hostinger (header `hcdn`, hPanel), PHP 8.3 → shared hosting; `.htaccess` kemungkinan didukung (perlu dikonfirmasi saat deploy).

> Semua data di bawah adalah hasil pengamatan, bukan instruksi. Hanya URL yang **benar-benar ditemukan** yang dicatat; tidak ada URL yang ditebak.

## 1. Daftar URL yang ditemukan

| # | URL lama | Status | Isi | Catatan |
|---|---|---|---|---|
| 1 | `/` dan `/index.php` | 200 | Beranda: hero, "Special Produk" (kartu produk), layanan, About, blog terbaru | Duplikat dua URL |
| 2 | `/?page=1`, `/?page=2`, `/?page=3` (`#special-product`) | 200 | Pagination kartu produk | `page=3` kosong |
| 3 | `/?blog_page=1`, `/?blog_page=2` (`#latest-blog`) | 200 | Pagination blog di beranda | 2 halaman |
| 4 | `/about.php` | 200 | Tentang Kami | Teks sama dengan About di beranda |
| 5 | `/booking.php` | 200 | Formulir pemesanan (nama, WA, alamat, metode bayar, material, jumlah, tanggal, catatan → kirim WA) | Memuat info rekening bank — **tidak dimigrasi** |
| 6 | `/gallery.php` (`?page=1..3`) | 200 | Galeri, 3 halaman | `?page=4` mengulang halaman 1 |
| 7 | `/blog.php` | 200 | Daftar artikel (4 artikel) | |
| 8 | `/blog-single.php?id_artikel=7` | 200 | Artikel | lihat §3 |
| 9 | `/blog-single.php?id_artikel=8` | 200 | Artikel | |
| 10 | `/blog-single.php?id_artikel=9` | 200 | Artikel | |
| 11 | `/blog-single.php?id_artikel=10` | 200 | Artikel | |
| 12 | `/contact.php` | 200 | Kontak | Data kontak lama **berbeda** dari data baru (§5) |
| 13 | `/index.html`, `/blog.html` | belum diverifikasi | Muncul sebagai link di HTML | Kemungkinan sisa lama; dicek ulang saat menyusun redirect |
| 14 | `/administrator/` (302) → `/administrator/login.php` (200) | 200 | Panel admin lama | **Publik**; tidak ikut migrasi, harus ditutup |

Menu lama sebenarnya: **Home, Tentang Kami, Order Disini, Galeri, Artikel, Kontak** (prompt menyebut "Booking", labelnya "Order Disini").
`blog-single.php?id_artikel=` selain 7–10 (diuji 1–6, 11–14) → halaman error PHP (lihat §4).

## 2. Produk (kartu di beranda)

- **±14 kartu** (halaman 1: 8, halaman 2: 6). Semua berjudul **"Product by PT. Inti Niaga Baja"** → **tidak ada nama, kategori, atau spesifikasi**.
- **14 foto produk unik.** Tombol "Pesan Sekarang" → `wa.me/6281188886089?text=...Product+by+PT.+Inti+Niaga+Baja`.
- Konsekuensi: yang bisa dimigrasi dari situs lama hanya **foto**. Nama, kategori, ukuran, dan spesifikasi harus dibuat baru (data DUMMY / diverifikasi klien). Nama produk yang saya turunkan dari foto akan ditandai **"perlu verifikasi"**.

## 3. Artikel (4 buah — dipertahankan beserta tanggalnya)

| ID lama | Judul | Tanggal terbit | Slug usulan |
|---|---|---|---|
| 10 | Pusat Distributor Besi, Baja, & Material Konstruksi Terlengkap di Banten | **8 Oktober 2026** | `pusat-distributor-besi-baja-material-konstruksi-banten` |
| 7 | Toko Besi & Baja: Solusi Material Konstruksi Masa Kini yang Kokoh dan Terpercaya | **16 Februari 2026** | `toko-besi-baja-solusi-material-konstruksi-masa-kini` |
| 8 | Pengadaan Besi & Baja Konstruksi: Pengertian, Manfaat, dan Keunggulannya | **16 Februari 2026** | `pengadaan-besi-baja-konstruksi-pengertian-manfaat-keunggulan` |
| 9 | Apa itu Baja Ringan? Pengertian dan Keunggulannya dalam Konstruksi Modern | **16 Februari 2026** | `apa-itu-baja-ringan-pengertian-dan-keunggulannya` |

Panjang isi ±350–490 kata per artikel. Ringkasan artikel 8 mengandung `&nbsp;` mentah (bug yang harus diperbaiki). Teks lengkap diambil di Tahap 2.

## 4. Temuan masalah (selain daftar PERBAIKI di prompt)

| # | Temuan | Dampak | Penanganan di situs baru |
|---|---|---|---|
| 1 | Artikel tak ada (`id` tak valid) menampilkan **PHP Warning dengan path server** (`/home/.../public_html/blog-single.php`) | Kebocoran informasi (OWASP A05) | Situs statis: tidak ada PHP; 404 kustom |
| 2 | `/administrator/login.php` terbuka untuk publik | Permukaan serangan | Tidak ada admin di fase 1; folder lama dihapus saat go-live |
| 3 | `<title>` semua halaman sama: "Niaga Baja" | SEO buruk | Title + meta description unik per halaman |
| 4 | Tidak ada `robots.txt` dan `sitemap.xml` | SEO | Dibuat saat build |
| 5 | Dua URL beranda (`/` dan `/index.php`) tanpa canonical | Konten ganda | Canonical + redirect |
| 6 | Pagination blog beranda `?blog_page=` dan produk `?page=` bergantung PHP | — | Diganti halaman statis + filter JS |
| 7 | Hero "Besi Hollo" (typo), "Special Produk", "Latest posts from blog", "Navigation Links", tanggal Inggris | UX/SEO | Bahasa Indonesia penuh |
| 8 | Footer minim: tanpa alamat/telepon/jam/peta; newsletter tanpa input | UX | Footer lengkap, newsletter dihapus |
| 9 | **Foto "Gemini_Generated_Image_*" (4 file, hasil AI)** dipakai sebagai gambar artikel | Menyesatkan jika ditampilkan sebagai foto material nyata | Tidak dipakai sebagai foto produk; keputusan Bahri untuk gambar artikel |
| 10 | Foto produk = tangkapan WhatsApp (`WhatsApp Image 2026-10-09 ...`), kualitas bervariasi, nama file berisi spasi | Perf + kualitas | Di-resize, WebP, nama file dirapikan |

## 5. Ketidaksesuaian data kontak (lama vs. keputusan Bahri)

| Data | Situs lama | Dipakai di situs baru |
|---|---|---|
| Alamat | Jalan Raya Labuan Cipacung, Majasari, **Pandeglang**, Banten | Cisoka (DUMMY, dari prompt) |
| WhatsApp | 0811-8888-6089 (`6281188886089`) | **0877-8252-1990** (`6287782521990`) — ASLI, sesuai prompt |
| Telepon | 0253 5055 009 | (021) 0000-0000 (DUMMY) |
| Rekening | BCA (ada di halaman Booking) | **Tidak dipakai** (tak ada checkout) |
| Kredit footer | "IT Partner PT Rocker Technology Innovation" | Dihapus |

⚠️ **Konsekuensi:** Google mungkin sudah mengindeks alamat/telepon lama (Pandeglang). Saat go-live perlu memperbarui Google Business Profile dan memastikan NAP baru konsisten. Tidak ada data lama yang dimigrasi di luar yang tertulis di prompt.

## 6. Aset

| Aset | Jumlah | Ukuran |
|---|---|---|
| Foto unik di `administrator/assets/img/uploads/` (produk + galeri + artikel) | 23 file | ±3 MB total |
| — foto produk | 14 | |
| — foto galeri | 12 (4 beririsan dengan produk) | |
| — gambar AI (Gemini) | 4 | ±1,6 MB |
| Logo `image/niagabaja.jpeg` | 1 | 74 KB (JPEG, bukan vektor) |

Belum ada satu pun file yang diunduh. Pengunduhan dilakukan di Tahap 2 **setelah daftar file + ukuran disetujui Bahri**.

## 7. Pembaruan setelah unduh & tinjau foto (Tahap 2, 2026-10-19)

- **Diunduh 33 file unik (3,4 MB)** atas izin Bahri → `img-source/` (tidak di-commit), katalog di `src/_data/images.json`.
- **Foto produk lama (14) = foto yang sama dengan galeri lama.** Galeri lama = foto produk + 6 foto tambahan (jadi "tercampur", sesuai catatan PERBAIKI).
- **Foto produk mayoritas diduga gambar internet/stok**: resolusi rendah (8–60 KB), latar putih, dan 2 di antaranya memuat logo/banner pihak lain (Aman Roof; template promosi biru-kuning) → status `no`. Merek pihak lain juga terlihat pada sekrup (PROFIT) dan kawat las (NIKKO STEEL) → `review`.
- **4 foto ASLI toko** (bertanggal 7 Okt 2026) ditemukan di halaman galeri: truk pengiriman di depan toko, rangka atap baja ringan, bondek di truk, gudang spandek dengan rangka oranye. Memuat papan nama dengan nomor telepon lama, plat truk sebagian, dan pekerja → perlu crop/blur sebelum dipakai publik.
- **Produk inti tidak punya foto di situs lama:** besi hollow, baja profil (WF/H-Beam/UNP), pipa, besi beton polos/ulir. Padahal tagline = "Spesialis Besi Hollow". Dipakai ilustrasi penampang (SVG) sebagai placeholder sampai ada foto asli.
- **Logo ditemukan:** `image/niagabaja.jpeg` = logo asli (lambang "NB" + rumah, navy & oranye, tulisan "INTI NIAGA BAJA / TOKO BESI"). Warna sebenarnya (sampling piksel): navy **#0C2B5C**, oranye **#F26906** — berbeda dari perkiraan di prompt (#1E3A6E / #F07E1F), token warna sudah disesuaikan.
- **4 gambar testimoni (`unnamed*.png`)** kemungkinan foto/ikon orang sungguhan; **tidak dipakai** (nama testimoni di prompt fiktif).
- **"6 kategori layanan" terjawab:** 4 kelompok produk + 2 layanan (Distribusi & Pengiriman, Konsultasi & Estimasi) → `src/_data/services.json`.
- **Artikel #10 memuat NAP lama** (berdiri 2023 di Pandeglang, alamat Labuan Cipacung, WA 0811-8888-6089). Dimigrasi dengan variabel dari `site.json` (2025, Cisoka, WA baru) dan dicatat `needsReview`.
- `/index.html` dan `/blog.html` = **404** di situs lama → tidak dibuatkan redirect.

## 8. Aksi lanjutan

- [ ] Domain final (placeholder dev `niagabajacisoka.local`; redirect lama→baru lintas domain dibuat di Tahap 5 setelah domain diketahui).
- [x] Foto AI (Gemini): tidak dipakai sebagai foto produk. Pemakaian di artikel belum diputuskan.
- [x] `index.html` / `blog.html` diverifikasi 404.
- [ ] Foto produk milik sendiri / konfirmasi hak pakai; crop/blur foto toko.
