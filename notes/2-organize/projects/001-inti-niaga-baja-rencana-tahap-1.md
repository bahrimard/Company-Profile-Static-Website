# 001 — Rencana Tahap 1 (Versi Statis)

- **Tanggal:** 2026-10-19
- **Status:** ✅ **Disetujui Bahri 2026-10-19**, dengan perubahan: (1) **Docker dipakai untuk dev lokal** (produksi tetap shared hosting tanpa Docker, upload file saja); (2) domain final **berbeda** dari situs lama (placeholder `niagabajacisoka.local`); (3) **kalkulator berat besi masuk fase 1**; (4) foto AI tidak dipakai sebagai foto produk. Tahap 2 selesai — lihat HANDOFF. Bagian di bawah ditulis sebelum perubahan itu; yang bertentangan digantikan oleh poin di atas dan D-006…D-010.
- **Dasar:** prompt asli + keputusan Bahri (lihat [prompt](../../1-capture/prompts/001-inti-niaga-baja-company-profile.md)) dan [audit situs lama](001-inti-niaga-baja-audit-situs-lama.md).

> Catatan kejujuran: nama paket, lisensi, dan versi di bawah berasal dari pengetahuan saya dan **belum diverifikasi** (belum ada project). Di Tahap 2 semuanya dicek dengan `npm view`/`npm install` dan hasilnya dicatat; yang tak terverifikasi diganti.

## 0. Ringkasan keputusan arsitektur

| Hal | Keputusan |
|---|---|
| Jenis | Website **statis murni**, tanpa PHP/WordPress/Laravel, tanpa database. Docker hanya untuk dev lokal |
| Hosting | Shared hosting Apache/LiteSpeed. Di server hanya ada file hasil build + `.htaccess` |
| Build | Lokal di laptop Bahri (Node.js) → folder `dist/` → upload zip ke `public_html` |
| Edit konten | Edit file data (`.json`) / artikel (`.md`) → `npm run build` → upload ulang |
| Fitur dinamis | Dilakukan di browser (JS): filter/cari katalog, pesan WA, Daftar Penawaran |
| Fase 2 | Laravel + Filament (prompt asli) tetap tersimpan, **tidak dikerjakan** kecuali diminta |

## 1. Paket & lisensi (usulan)

Semua gratis. Runtime di server: **nol dependensi**. Paket hanya dipakai saat build di laptop.

| Paket | Fungsi | Lisensi* |
|---|---|---|
| `@11ty/eleventy` | Generator situs statis | MIT |
| `tailwindcss` (+ CLI) | CSS + design token, build jadi 1 file kecil | MIT |
| `sharp` | Resize gambar, WebP, buang EXIF | Apache-2.0 |
| `markdown-it` | Artikel `.md` → HTML | MIT |
| `sanitize-html` | Sanitasi HTML artikel saat build (pengganti HTML Purifier) | MIT |
| `html-minifier-terser` | Minify HTML | MIT |
| Fontsource (Barlow Condensed, Inter) | Font self-host | font: OFL; paket: MIT |
| `lighthouse` | Audit performa/SEO/aksesibilitas | Apache-2.0 |
| `@axe-core/cli` | Audit aksesibilitas | MPL-2.0 |
| `linkinator` | Cek link rusak | MIT |
| `node:test` (bawaan Node) | Unit test | — |

\*perkiraan, diverifikasi di Tahap 2. Tidak ada plugin/layanan berbayar. Tidak ada skrip pihak ketiga di halaman (tanpa Google Analytics, tanpa CDN).

**Alternatif yang saya pertimbangkan:** HTML tulis-tangan tanpa generator (setup paling ringan, tapi 25+ halaman produk dan header/footer jadi duplikat → rawan salah). Eleventy dipilih karena **di hosting tetap hanya file HTML**.

## 2. Struktur folder (di `projects/001-inti-niaga-baja/`)

```
001-inti-niaga-baja/
├── README.md                # cara build, edit konten, deploy
├── CONTENT-GUIDE.md         # cara mengubah produk/harga/artikel tanpa ngoding
├── package.json / package-lock.json
├── eleventy.config.js
├── .env.example             # SITE_URL, SITE_LAUNCHED (tanpa secret)
├── src/
│   ├── _data/
│   │   ├── site.json        # NAP, WA, jam, sosmed, peta, SEO default (flag dummy)
│   │   ├── categories.json
│   │   ├── products.json    # produk + varian + spesifikasi
│   │   ├── services.json
│   │   ├── advantages.json
│   │   ├── testimonials.json
│   │   ├── gallery.json
│   │   ├── serviceAreas.json
│   │   └── redirects.json   # sumber .htaccess
│   ├── _includes/           # layout, partial, komponen
│   ├── artikel/*.md         # 4 artikel lama (front matter: judul, tanggal, ringkasan)
│   ├── *.njk                # halaman: index, tentang-kami, produk, kontak, ...
│   ├── assets/{css,js,fonts}
│   └── img-source/          # foto asli (di-resize saat build)
├── scripts/
│   ├── check-dummy.js       # daftar semua data DUMMY (go-live gate)
│   ├── validate-data.js     # validasi skema data
│   └── build-htaccess.js    # .htaccess + redirect dari redirects.json
├── tests/                   # node:test
└── dist/                    # hasil build (diabaikan git; ini yang di-upload)
```

## 3. Model data (pengganti skema database)

Semua di JSON, divalidasi saat build; build gagal bila skema salah.

- **Produk:** `id`, `slug`, `name`, `category`, `brand`, `description`, `images[]`, `standard` (mis. SNI), `featured`, `active`, `dummy`, `needsVerification`.
- **Varian:** `sku`, `size`, `thickness`, `length`, `weightPerUnit`, `unit` (batang/lembar/meter/kg/roll/dus), `price` (boleh `null`), `stock` (`tersedia`/`inden`/`habis`), `priceUpdatedAt`, `dummy`.
- **Spesifikasi tambahan:** `extraSpecs: [{label, value}]` (warna atap, profil gelombang, dll).
- **Harga kosong** → "Hubungi kami untuk harga terbaik". **Harga ada** → ditampilkan bersama "Diperbarui 19 Oktober 2026" dan label "harga contoh" selama `dummy`.
- **Seeder:** 7 kategori, ±25 produk, ±80 varian; sebagian harga `null`. Semua `dummy: true`.
- **Nomor WA:** normalisasi `08xx/+62/62xx` → `628xx` (untuk `wa.me`), tampil `08xx`. Dibuat sebagai fungsi murni yang dipakai build **dan** browser, diuji.

## 4. Peta URL baru + redirect 301

### URL baru

| URL | Isi |
|---|---|
| `/` | Beranda |
| `/tentang-kami/` | Profil, sejarah, visi-misi |
| `/produk/` | Katalog (filter kategori/stok, cari, halaman) |
| `/kategori/<slug>/` | 7 halaman kategori (isi unik, bukan doorway) |
| `/produk/<slug>/` | Detail produk |
| `/daftar-penawaran/` | Pengganti Booking |
| `/galeri/` | Foto proyek/pengiriman/toko |
| `/artikel/` dan `/artikel/<slug>/` | Blog |
| `/kontak/` | Alamat, jam, peta (click-to-load), Petunjuk Arah |
| `/kebijakan-privasi/` | Kebijakan privasi |
| `/404.html`, `/sitemap.xml`, `/robots.txt` | Teknis |

Tidak ada halaman per-daerah (menghindari doorway pages); area layanan hanya bagian di Beranda dan Kontak.

### Pemetaan redirect (semua satu lompatan, tanpa rantai)

| URL lama | → URL baru |
|---|---|
| `/index.php`, `/index.html` | `/` |
| `/?page=N`, `/?blog_page=N` (di beranda) | `/produk/` dan `/artikel/` |
| `/about.php` | `/tentang-kami/` |
| `/booking.php` | `/daftar-penawaran/` |
| `/gallery.php` (`?page=1..3`) | `/galeri/` |
| `/blog.php`, `/blog.html` | `/artikel/` |
| `/blog-single.php?id_artikel=10` | `/artikel/pusat-distributor-besi-baja-material-konstruksi-banten/` |
| `/blog-single.php?id_artikel=7` | `/artikel/toko-besi-baja-solusi-material-konstruksi-masa-kini/` |
| `/blog-single.php?id_artikel=8` | `/artikel/pengadaan-besi-baja-konstruksi-pengertian-manfaat-keunggulan/` |
| `/blog-single.php?id_artikel=9` | `/artikel/apa-itu-baja-ringan-pengertian-dan-keunggulannya/` |
| `/contact.php` | `/kontak/` |
| `/administrator/*` | **404** (dihapus, bukan redirect) |
| id artikel lain | 404 kustom (tanpa pesan error PHP) |

Dibuat lewat `.htaccess` (`RewriteCond %{QUERY_STRING}` + `RewriteRule ... [R=301,L]`). Aturan HTTPS/www digabung agar tak jadi dua lompatan. Hanya path internal yang boleh jadi target (diuji). **Syarat:** domain tetap sama; bila domain berubah, ditambah redirect level domain.

## 5. Fitur sisi-klien

- **Katalog:** halaman hasil build + `search-index.json` kecil; filter kategori/stok/cari nama di JS, status disimpan di URL (`?kategori=...&stok=...&q=...`). Sort hanya dari daftar putih. Tanpa JS, halaman kategori statis tetap berisi daftar produk.
- **Detail produk:** pilih varian, jumlah → tombol "Pesan via WhatsApp" dan "Tambah ke Daftar Penawaran". Tabel spesifikasi: kartu di HP, tabel di desktop.
- **Pesan WhatsApp:** template dari `site.json` (`{produk}`, `{varian}`, `{jumlah}`, `{satuan}`, `{url}`), di-URL-encode, link `https://wa.me/6287782521990?text=...`. Mode "nomor utama saja"; kode rotasi nomor disiapkan tapi nonaktif.
- **Daftar Penawaran:** localStorage (try/catch), maks 30 item **dan** batas panjang pesan; bila terlampaui → pesan jelas + tombol "Salin pesan". Validasi ulang terhadap `products-index.json` (versi build) → item usang diberi tanda. Render pakai `textContent` (data localStorage dianggap tak tepercaya).
- **Klik WA:** tidak bisa dicatat tanpa server. Fase 1 hanya memasang atribut `data-wa-source` (hero/produk/penawaran/floating) + event, agar Fase 2 atau analitik bisa dipasang kemudian. **Statistik klik: ditunda ke Fase 2.**
- **Peta:** iframe Google Maps embed baru dimuat saat tombol diklik; URL harus berawalan `https://www.google.com/maps/embed` (divalidasi saat build).
- **Tanpa JS:** konten, tautan `wa.me` biasa, dan kontak tetap berfungsi (progressive enhancement).

## 6. Strategi "cache" di situs statis

| Lapisan | Cara |
|---|---|
| Server | `.htaccess`: `Cache-Control` panjang (immutable) untuk aset ber-hash, pendek untuk HTML; gzip/brotli bila tersedia |
| Build | Nama file CSS/JS/gambar memakai hash isi → tak ada invalidasi manual |
| Browser | Pencarian dikerjakan dari 1 file indeks (di-cache), **tanpa menyimpan kombinasi hasil** |
| Redis / `CACHE_STORE` / observer | **Tidak relevan** (hanya Fase 2) |

## 7. Konsep visual — "Blueprint & Steel"

**Ide:** tampilan industrial berbasis gambar teknik. Latar navy dengan grid blueprint tipis (CSS murni), potongan profil baja (SVG) sebagai ikon kategori dan hero, aksen "strip peringatan" oranye tipis, tipografi condensed tegas. Mobile-first.

**Tipografi:** judul **Barlow Condensed** (600/700) — tegas, hemat lebar di layar HP; isi **Inter** (variabel) — sangat terbaca. Self-host + `font-display: swap` + fallback sistem. Poppins (font situs lama) tidak dipertahankan: huruf lebar boros ruang di layar HP dan kesannya generik; Barlow Condensed memberi identitas industrial yang lebih tegas.

**Token warna (kontras dihitung, rasio WCAG):**

| Token | Hex | Dipakai untuk | Kontras |
|---|---|---|---|
| `navy-700` | `#1E3A6E` | warna utama (header, judul, footer) | 11,1:1 vs putih |
| `navy-900` | `#0F1F40` | latar hero/footer, teks di atas oranye | — |
| `orange-500` | `#F07E1F` | **latar tombol utama & grafis**, bukan teks | teks `navy-900` di atasnya **6,0:1** ✅ |
| `orange-700` | `#B8560A` | **teks/tautan oranye di latar putih** | 4,8:1 ✅ |
| `wa-600` | `#0F7A45` | tombol WhatsApp (hijau WA yang lebih gelap) | putih di atasnya **5,4:1** ✅ |
| `slate-600` | `#475569` | teks sekunder | 7,6:1 (putih) ✅ |
| `slate-300` | `#CBD5E1` | teks di atas navy-900 | 11,0:1 ✅ |

**Temuan penting:** oranye brand `#F07E1F` dengan teks putih hanya **2,7:1** (gagal AA), dan hijau WA resmi `#25D366` dengan putih hanya **2,0:1**. Maka tombol utama = latar oranye + **teks navy gelap**; tombol WA memakai hijau WA lebih gelap. Oranye sebagai teks hanya `orange-700` di latar putih; di latar abu muda dipakai varian yang lebih gelap (diverifikasi saat Tahap 2). Warna final **diverifikasi dengan file logo asli**.

**Komponen:**
- **Kartu produk:** foto 4:3 (rasio tetap, tak ada CLS) → nama → kategori → "chip" spesifikasi (`40×40 · 1,2 mm · 6 m`) → status stok (ikon + teks, bukan warna saja) → tombol di bawah foto, **tidak menutupi foto**, teks utuh dengan `min-height` dan `white-space` yang aman.
- **Tombol WA melayang:** tidak menutupi konten penting; ruang bawah halaman disisakan.
- **Hero:** tagline, positioning, "Lihat Produk" + "Pesan via WhatsApp"; ilustrasi SVG (bukan foto) → LCP cepat.
- **Logo:** teks sederhana "INTI NIAGA BAJA / Toko Besi" sampai file asli ada; ditampilkan **di header saja**.

## 8. "Kejutan" yang saya usulkan

| # | Ide | Status | Catatan |
|---|---|---|---|
| 1 | Hero + ikon kategori memakai **SVG penampang profil baja** (hollow, WF, UNP, C-channel, besi beton) | Termasuk | Ringan, khas, tak butuh foto |
| 2 | **"Cek Area Pengiriman"**: pilih kecamatan → info gratis ongkir/jadwal; di luar area → "Hubungi kami" | Termasuk | Data dari `serviceAreas.json` |
| 3 | **Gate go-live:** `npm run build:launch` **gagal** selama masih ada data DUMMY; selama pra-rilis halaman `noindex` + banner internal | Termasuk | Mencegah NAP/harga/testimoni palsu terindeks |
| 4 | **Cetak / Simpan PDF** Daftar Penawaran (CSS print) | Termasuk | Berguna untuk kontraktor |
| 5 | **Kalkulator berat besi** (hollow, besi beton, plat) | Butuh persetujuan (tambahan scope) | Sejalan dengan "konsultasi & estimasi" |
| 6 | Service worker agar katalog bisa dibuka dengan sinyal lemah | Tidak diusulkan sekarang | Risiko cache basi; bisa Fase 1b |

## 9. Pemetaan OWASP Top 10 (edisi 2021) ke situs statis

| Kategori | Relevansi statis | Implementasi |
|---|---|---|
| A01 Broken Access Control | Tidak ada login/admin | Hapus `/administrator`; blok dotfile & direktori; `Options -Indexes` |
| A02 Cryptographic Failures | HTTPS | Paksa HTTPS; HSTS (setelah HTTPS stabil) |
| A03 Injection (termasuk XSS) | Tak ada SQL/server | Output di build di-escape; HTML artikel disanitasi (`sanitize-html`, whitelist); JSON-LD di-serialisasi aman (escape `<`); data localStorage dirender `textContent`; tanpa `innerHTML` dari data tak tepercaya |
| A04 Insecure Design | Data palsu | Gate DUMMY, `noindex` pra-rilis, validasi URL peta |
| A05 Security Misconfiguration | `.htaccess` | CSP, `frame-ancestors`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, tanpa info versi; halaman 404/403 kustom |
| A06 Vulnerable Components | Hanya saat build | Lockfile di-commit; `npm audit` di checklist; tanpa dependensi runtime |
| A07 Auth Failures | Tidak ada | N/A |
| A08 Integrity Failures | Skrip pihak ketiga | Tidak ada CDN/skrip luar; semua aset self-host |
| A09 Logging | Tidak ada server log sendiri | Log akses dari hosting; N/A aplikasi |
| A10 SSRF | Tidak ada server | N/A |

**CSP usulan:** `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://www.google.com/maps/; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`. Alasan: tanpa inline script/`eval` (JS vanilla, bukan Alpine), tanpa pihak ketiga selain iframe peta. JSON-LD bertipe `application/ld+json` tidak dieksekusi sehingga tak terblokir. Header di-set lewat `.htaccess` (butuh `mod_headers`; dikonfirmasi saat deploy).
Upload SVG/PHP: tidak ada fitur upload. Folder `img-source` tak ikut di-upload.

## 10. SEO & SEO lokal

- Title/description unik per halaman. Contoh beranda: **"Inti Niaga Baja – Toko Besi & Baja Ringan di Cisoka, Tangerang"**.
- Canonical, sitemap.xml & robots.txt dibuat saat build; Open Graph + gambar per produk/artikel (preview WhatsApp).
- JSON-LD: `LocalBusiness` (HardwareStore bila sesuai) dengan alamat, geo, jam, telepon, `areaServed`; `Product` (**tanpa `offers` bila harga null atau DUMMY**); `Article`; `BreadcrumbList`. **Tidak ada Review/AggregateRating dari testimoni DUMMY.**
- NAP satu sumber (`site.json`), identik di footer, kontak, dan JSON-LD.
- Format: Rupiah `Rp 1.250.000`, desimal `0,75 mm`, tanggal `16 Februari 2026`.
- Di panduan deploy: hubungkan Google Business Profile (perbarui alamat lama) dan daftarkan sitemap di Google Search Console.

## 11. Pengujian & cara ukur

| Yang diuji | Cara |
|---|---|
| Normalisasi WA, builder pesan, URL-encode, panjang pesan | `node:test` |
| Format Rupiah/tanggal/desimal | `node:test` |
| Skema data, slug unik, tak ada ID ganda | `validate-data.js` |
| Tak ada `innerHTML` dengan data dinamis, tak ada inline script, semua `<img>` punya `alt` | tes pada `dist/` |
| Redirect: tanpa rantai, target hanya path internal | tes pada `redirects.json` |
| Link rusak | `linkinator` |
| Aksesibilitas | `axe` + cek kontras token |
| Lighthouse mobile ≥ 90/90/90/95 | `lighthouse` pada `dist/` yang disajikan lokal (throttling mobile bawaan), diulang di hosting; `noindex` dimatikan saat ukur SEO |
| LCP/CLS | lab (Lighthouse); INP = TBT sebagai proxy, lalu data lapangan setelah live |
| Gate DUMMY | tes: build launch gagal bila ada `dummy: true` |

## 12. Tahapan versi statis

| Tahap | Isi | Output yang perlu Bahri cek |
|---|---|---|
| **1** | Pendataan + rencana (ini) | Setujui rencana + jawab pertanyaan §13 |
| **2** | Setup project, data/seeder DUMMY, unduh & olah aset lama (izin per daftar file) | Struktur, data, foto hasil olah |
| **3** | Template dan halaman publik | Tampilan HP dan desktop |
| **4** | Fitur WA, katalog JS, Daftar Penawaran | Alur pesan end-to-end |
| **5** | SEO + SEO lokal, header keamanan, redirect, optimasi | Skor Lighthouse |
| **6** | Tes, panduan deploy shared hosting, checklist migrasi & go-live, **daftar semua data DUMMY** | Checklist go-live |

Tiap tahap diakhiri ringkasan + review keamanan singkat + risiko tersisa. **Tidak ada commit/push tanpa konfirmasi.**

## 13. Yang perlu persetujuan / jawaban Bahri

1. Setuju stack **Eleventy + Tailwind + JS vanilla** (vs HTML tulis-tangan)?
2. Setuju konsep visual "Blueprint & Steel", font Barlow Condensed + Inter, dan token warna di §7?
3. **Domain final** tetap `niagabajacipacung.com`?
4. **Foto AI (Gemini)** dipakai atau tidak? (usulan: tidak dipakai sebagai foto produk)
5. **Kalkulator berat besi** (kejutan #5): masuk fase 1 atau nanti?
6. Boleh saya **mengunduh** 23 foto + logo lama (±3 MB) ke folder project di Tahap 2? (daftar file ada di audit)
7. Project ini ikut repo yang sama (`projects/001-inti-niaga-baja/`)? Asumsi: ya.
8. *(Info, sudah diterapkan sesuai arahan Bahri)* Aturan workspace "Docker wajib" diubah menjadi "kecuali project menyatakan lain" (D-006). Beri tahu bila ingin beda.
