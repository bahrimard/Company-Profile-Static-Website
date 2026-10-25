# Data Model & Kontrak URL — dari Statis ke Dinamis

> Bahan: `upstream/static/projects/001-inti-niaga-baja/src/_data/*.json` dan `upstream/static/projects/001-inti-niaga-baja/src/artikel/posts/*.md` (submodule repo statis; path relatif terhadap root repo dinamis, versi terkunci: `git submodule status`).
> Nama tabel/kolom di bawah adalah **usulan logis, agnostik stack/DB** (relasional diasumsikan karena data katalog sangat relasional; bila memilih lain, catat alasannya). Boleh disesuaikan di Tahap 0 asal pemetaan seeder tetap 1:1 dan tercatat di `docs/DECISIONS.md`. Pada pola microservices, tiap kelompok tabel menjadi milik satu service (lihat kolom **Modul**).
> Angka per 2026-10-25: 7 kategori, 28 produk, 79 varian (21 tanpa harga), 4 artikel, 5 galeri, 3 testimoni, 6 layanan, 5 keunggulan, 15 aturan redirect, 29 entri katalog gambar, **54 entri DUMMY**.

## 1. Kontrak URL publik (WAJIB sama dengan versi statis)

| Path | Isi | Catatan |
|---|---|---|
| `/` | Beranda | |
| `/produk/` | Katalog + filter | Query `?q=&kategori=&stok=&hal=` (daftar putih; nilai asing diabaikan) |
| `/produk/{slug}/` | Detail produk (28) | slug dari `products.json` |
| `/kategori/{slug}/` | Kategori (7) | slug dari `categories.json` |
| `/artikel/` · `/artikel/{slug}/` | Daftar & detail artikel (4) | slug dari front matter |
| `/tentang-kami/` · `/kontak/` · `/galeri/` | Halaman | |
| `/daftar-penawaran/` · `/kalkulator-berat/` | Fitur | |
| `/kebijakan-privasi/` | Privasi | Perbarui bila versi dinamis menyimpan data (statistik klik WA) |
| `/sitemap.xml` · `/robots.txt` · 404 kustom | SEO | noindex selama pra-rilis |

Trailing slash dipertahankan (URL kanonik berakhiran `/`). Redirect situs lama tetap dari tabel `redirects` (lihat §3.10). Bila admin ada di path yang sama (`/admin`), pastikan tidak bentrok dan di-`Disallow`.

## 2. Konvensi umum

- **DUMMY:** setiap entri yang punya `"dummy": true|false` → kolom `is_dummy boolean`. Gate go-live menolak bila ada `is_dummy = true` pada data yang tayang. Nilai `false` berarti sudah diverifikasi Bahri (jangan dihapus jadi null — D-015).
- **needsReview / needsVerification** → kolom `review_notes json` / `needs_verification boolean`; ikut gate go-live.
- Harga: `integer` Rupiah (tanpa desimal), **boleh null** → tampil "Hubungi kami untuk harga terbaik". Bila ada, tampilkan `price_updated_at`.
- Angka teknis (berat, tebal, panjang): `decimal`, satuan tersirat (kg, mm, m) seperti di JSON.
- Teks UI tetap Bahasa Indonesia; enum disimpan sebagai string Indonesia agar konsisten dengan data (`tersedia/inden/habis`).

## 3. Peta JSON → tabel

### 3.1 `categories.json` → `categories`
`slug` (unique), `name`, `icon` (id sprite tanpa prefiks `i-`), `order` → `sort_order`, `summary`, `description`.

### 3.2 `products.json` → `products` + `product_variants` + `product_specs` + `product_images`
- **products:** `slug` (unique), `name`, `category` → `category_id` (via slug), `brand` (null), `standard` (null, mis. SNI), `description`, `featured`, `active`, `needsVerification`, `placeholder` (id ilustrasi bila belum ada foto), `dummy`.
- **product_variants** (`variants[]`): `sku` (unique), `size` (teks tampilan, mis. "150 × 75 × 5 × 7 mm"), `thickness`, `length`, `weight`, `weightNote` ("teoritis"…), `unit` enum `batang|lembar|meter|kg|roll|dus|buah`, `price` (nullable), `stock` enum `tersedia|inden|habis` (+ `stock_qty` opsional bila §5.2.4 dijawab begitu), `priceUpdatedAt` → `price_updated_at` (date, nullable), `dummy`, + `sort_order` (urutan array).
- **product_specs** (`extraSpecs[]`): `label`, `value`, `sort_order` — key-value fleksibel (warna atap, profil gelombang, diameter kawat las…).
- **product_images** (`images[]` berisi id katalog gambar): relasi ke `media`/`images` + `sort_order`. Saat ini semua `images` kosong; foto produk dipetakan lewat katalog gambar (§3.9).

### 3.3 `site.json` → `settings` (key-value atau satu baris terstruktur)
Identitas (`name`, `legalName`, `logoLabel`, `tagline`, `positioning`, `foundingYear`), `contact.whatsapp` (`number` ternormalisasi `628…`, `display` `08…`, `label`), `whatsappMode` (`primary`|`rotate`) + `whatsappPool[]` → tabel `wa_numbers`, `phone`, `email`, `address.*`, `geo.lat/lng`, `hours.rules[]` (days, opens, closes, label) + `note`, `social.*`, `map.embedUrl` (wajib `https://www.google.com/maps/embed?pb=…`), **`waTemplates`** (`general`, `product`, `quoteIntro`, `area`, `calc`; placeholder `{produk} {varian} {jumlah} {satuan} {url} {daerah} {hitungan}`), `quote.maxItems` (30) & `quote.maxMessageChars`, `seo.*`. Setiap sub-objek punya `dummy` sendiri → simpan per kunci.

### 3.4 `about.json` → `pages` (slug `tentang-kami`) atau blok terstruktur
`profile.paragraphs[]`, `nameStory.paragraphs[]` + `source`, `vision.text`, `mission.items[]`, `legality` (null). Masing-masing ber-`dummy`.

### 3.5 `advantages.json` → `advantages`
`order`, `icon`, `title`, `text`, `dummy`.

### 3.6 `services.json` → `services`
`id` → `key`, `kind`, `title`, `icon`, `order`, `categorySlugs[]` (pivot ke kategori), `text`, `source`.

### 3.7 `serviceAreas.json` → `service_areas` + pengaturan pengiriman
`regions[]` (`regency`, `districts[]`) → baris per kecamatan; `outsideAreaText`; `delivery` (`fleet`, `freeShipping.radiusKm`, `freeShipping.minPurchase`, `sameDay.confirmBefore`, `sameDay.timezoneLabel`, `sameDay.note`) → settings. `dummy` di tingkat file.

### 3.8 `gallery.json` → `gallery_items`
`id`, `image` (id katalog gambar), `category` enum `proyek|pengiriman|toko`, `caption`, `needsReview[]`, `dummy`.

### 3.9 `images.json` + `imageSizes.json` → `media`
`items[]`: `id`, `file` (nama file sumber — **file sumbernya tidak ikut**, hanya hasil olah), `kind` (`produk|toko|proyek|layanan|logo|ai-ilustrasi`), `use` (`ok|review|no` — `no` tak boleh diimpor/ditampilkan; `review` memblokir go-live), `alt`, `note`. `imageSizes.json` memberi `width`, `height`, `widths[]`, `hash` → nama file `assets/img/{id}-{width}.{hash}.webp`. Pada upload baru di admin: resize ke beberapa lebar, WebP, buang EXIF.

### 3.10 `redirects.json` → `redirects`
`rules[]`: `from` (path lama), `query` (opsional, cocok persis), `to` (**hanya path internal**) → status 301; `gone[]` → status 410 (mis. `/administrator`). Validasi: `to` tidak boleh URL absolut/domain luar; tanpa rantai.

### 3.11 `testimonials.json` → `testimonials`
`id`, `quote`, `name`, `role`, `place`, `dummy`.

### 3.12 `nav.json` & `ogImages.json`
Navigasi utama (`label`, `url`) → konfigurasi/menu. `ogImages` (default + per produk) → kolom `og_image` di produk / settings.

### 3.13 Artikel (`articles/*.md`) → `articles`
Front matter: `title`, `slug`, `date` → `published_at`, `summary`, `cover` (id ilustrasi SVG, mis. `i-cchannel` — D-011), `legacyId` + `legacyUrl` (untuk redirect), `migrated`, `legacyImage` (catatan). Isi Markdown → HTML **tersanitasi** saat disimpan/ditampilkan. Tambah `status` (draft/terbit), `meta_title`, `meta_description`.

**Modul pemilik data** (MASTER-PROMPT §5.1): `catalog` = 3.1, 3.2 · `site` = 3.3, 3.7, 3.10, 3.12 · `content` = 3.4, 3.5, 3.6, 3.8, 3.11, 3.13 · `media` = 3.9. Antar-service hanya saling merujuk lewat ID/slug dan API, bukan join lintas database.

## 4. Tabel baru (tidak ada di statis)

| Tabel | Modul | Isi |
|---|---|---|
| `users` + peran | `identity` | Super Admin, Editor (policy per resource, ditegakkan di server) |
| `activity_log` | `identity` | Siapa ubah apa, kapan (khusus Super Admin) |
| `wa_clicks` | `analytics` | `product_id?`, `variant_id?`, `source` (`product|quote|floating|hero|area|calc`), `page_path`, `created_at` — **tanpa IP/nomor/data pribadi** |
| `banners` | `content` | Hero beranda |
| antrean & cache | infrastruktur | Sesuai stack; wajib ada fallback tanpa layanan berbayar |

## 5. Aturan seeder

1. Seeder membaca **langsung** dari `upstream/static/projects/001-inti-niaga-baja/src/` (jangan salin-tempel isi ke kode). Setelah submodule di-bump, seeder dijalankan ulang dan selisihnya ditinjau.
2. Idempoten (upsert by `slug`/`sku`/`id`); jalankan dua kali → hasil sama.
3. Hitung & cocokkan jumlah baris dengan angka di kepala file ini; gagal keras bila beda.
4. Entri `use: "no"` di katalog gambar tidak diimpor.
5. Simpan `is_dummy` apa adanya. Data asli dari Bahri nanti masuk lewat admin/import, lalu flag dibalik ke `false`.
