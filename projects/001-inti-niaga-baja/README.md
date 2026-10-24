# Inti Niaga Baja — Company Profile + Katalog (statis)

Website company profile dan katalog produk **statis** untuk PT. Inti Niaga Baja (toko besi & distributor material baja, Cisoka, Tangerang). Order diarahkan ke WhatsApp. **Tidak ada backend, database, atau Docker di server produksi.**

- **Status:** Tahap 6 selesai (dokumentasi dan alat rilis). 49 halaman + JS interaktif + SEO teknis + `.htaccess` (CSP ketat, header keamanan, cache immutable, paksa HTTPS di produksi, redirect URL lama) + aset ber-hash + panduan deploy, checklist migrasi, checklist go-live, daftar DUMMY, dan skrip rilis/verifikasi. **Menunggu data asli, domain final, dan foto** dari Bahri sebelum go-live.
- **Dev lokal:** Docker (Node 24). **Produksi:** shared hosting; cukup upload isi `dist/`.
- **Rencana lengkap & keputusan:** `../../notes/2-organize/projects/001-inti-niaga-baja-*.md`

> ⚠️ Hampir semua data (alamat, telepon, email, sosmed, jam, produk, harga, testimoni, area layanan) adalah **DUMMY**. Satu-satunya data asli: WhatsApp **0877-8252-1990**. Daftar lengkap: `npm run check:dummy -- --list`.

## Menjalankan (lokal, via Docker)

Prasyarat: Docker Desktop berjalan.

```bash
cp .env.example .env              # sekali saja
docker compose up --build         # dev server: http://localhost:8001 (live reload)
```

Perintah lain (semua lewat container, tidak perlu Node di laptop):

```bash
docker compose run --rm app npm test               # tes (format, WhatsApp, kontras WCAG, data, gate)
docker compose run --rm app npm run validate       # validasi data
docker compose run --rm app npm run build          # hasil di ./dist (mode pra-rilis, noindex)
docker compose run --rm app npm run images         # olah ulang foto dari img-source/ -> WebP
docker compose run --rm app npm run check:dummy -- --list   # daftar data DUMMY
docker compose run --rm app npm run build:launch   # build produksi — GAGAL selama masih ada DUMMY / SITE_URL placeholder
docker compose down                                # hentikan
```

## Deploy ke shared hosting (ringkas; panduan lengkap di Tahap 6)

1. Set `SITE_URL` ke domain final di `.env`, ganti semua data DUMMY, lalu `build:launch` harus lolos.
2. Zip isi folder `dist/` **kecuali `_deploy/`** → upload ke `public_html` (File Manager/FTP) → ekstrak. Pastikan `.htaccess` (file tersembunyi) ikut ter-upload.
3. Di situs **lama**: simpan isi `dist/_deploy/htaccess-situs-lama.txt` sebagai `.htaccess` (redirect 301 ke domain baru).

## Demo publik di Cloudflare Pages (noindex)

Live: **https://inti-niaga-baja-demo.pages.dev** (mode demo: banner "Versi demo", tidak diindeks mesin pencari).

```bash
powershell -File scripts/deploy-cloudflare.ps1           # build demo + konversi ke .tmp-cf/site (tanpa upload)
powershell -File scripts/deploy-cloudflare.ps1 -Check    # + cek akses token ke Cloudflare Pages
powershell -File scripts/deploy-cloudflare.ps1 -Deploy   # + upload (PUBLIK — konfirmasi Bahri dulu)
```

Kredensial `CLOUDFLARE_API_TOKEN` (izin Pages: Edit) + `CLOUDFLARE_ACCOUNT_ID` di `.env` root repo (di-ignore). `scripts/cloudflare-pages.mjs` menurunkan `_headers` dari `.htaccess` dan `_redirects` dari `redirects.json` (redirect berbasis query string tidak didukung Pages), membuang `.htaccess`/`_deploy`, dan membuat `robots.txt` `Allow` agar `noindex` terbaca (D-019).

## Rilis & verifikasi (butuh Docker Desktop; PowerShell)

```bash
powershell -File scripts/package-release.ps1 -Mode demo|launch [-SiteUrl https://domain]  # zip siap upload (+ sha256 + htaccess situs lama)
powershell -File scripts/verify-htaccess.ps1   # menguji .htaccess di Apache 2.4 nyata: header, cache, redirect, HTTPS (pra-rilis & produksi)
powershell -File scripts/lighthouse.ps1        # Lighthouse mobile pada build produksi (image alat ukur dibuat sekali)
powershell -File scripts/verify-live.ps1 -Domain domain.co.id -OldDomain niagabajacipacung.com   # periksa situs yang SUDAH diunggah + redirect situs lama
```

Dokumen go-live: `notes/2-organize/projects/001-inti-niaga-baja-{panduan-deploy,checklist-migrasi,checklist-go-live,daftar-data-dummy}.md`.

## Struktur

| Path | Fungsi |
|---|---|
| `src/_data/*.json` | **Sumber data** situs (site, kategori, produk, galeri, redirect, …). Flag `dummy: true` menandai data contoh |
| `src/_data/catalog.js` | Menggabungkan produk + kategori + gambar menjadi data siap-render (harga, ukuran, stok sudah diformat) |
| `src/_data/images.json` | Katalog gambar (alt, status `ok/review/no`, catatan hak pakai) |
| `src/_data/imageSizes.json` | Dihasilkan `npm run images` |
| `src/*.njk`, `src/produk/`, `src/kategori/`, `src/artikel/index.njk` | Halaman publik (Nunjucks) |
| `src/_includes/` | Layout dan komponen (header, footer, tombol WA, kartu, breadcrumb, CTA) |
| `src/artikel/posts/*.md` | 4 artikel lama (tanggal terbit dipertahankan; cover = ilustrasi SVG) |
| `src/lib/` | Fungsi murni: WhatsApp, format, teks, kalkulator berat, penyimpanan penawaran, filter katalog, dll. Dibundel esbuild ke `dist/assets/js/` (browser) dan dipakai langsung saat build (`jsonld.js`) |
| `src/{sitemap.xml,robots.txt,htaccess,deploy-redirect-situs-lama}.njk` | Menghasilkan `sitemap.xml`, `robots.txt`, `.htaccess`, dan `_deploy/htaccess-situs-lama.txt` (redirect untuk situs lama) |
| `src/assets/css/main.css` | Design token (Tailwind v4 `@theme`), font-face, komponen CSS |
| `src/assets/icons.svg` | Sprite ikon penampang profil baja + ikon antarmuka |
| `src/assets/img/` | Hasil olah gambar (WebP responsif + ikon) — dihasilkan, jangan edit manual |
| `scripts/` | `seed-dummy`, `validate-data`, `check-dummy`, `build-images`, `sample-logo-colors`, `cloudflare-pages.mjs` + `deploy-cloudflare.ps1` (demo Cloudflare Pages) |
| `tests/` | Tes `node:test` |
| `img-source/` | Foto sumber dari situs lama (**tidak di-commit**) + `manifest.json` |
| `dist/` | Hasil build (yang di-upload; tidak di-commit) |

## Catatan keamanan & hak pakai

- Tidak ada secret di proyek ini. `.env` hanya berisi `SITE_URL`, `SITE_LAUNCHED`, `DEV_PORT`.
- Foto produk situs lama **diduga gambar internet/stok** (ada logo/merek pihak lain). Dua di antaranya ditolak (`use: "no"`); sisanya berstatus `review` dan harus diganti/diverifikasi sebelum go-live.
- Metadata EXIF (termasuk GPS) dibuang saat olah gambar.
