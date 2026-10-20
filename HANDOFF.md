# HANDOFF — Titik Lanjut Kerja

> Baca file ini pertama kali saat melanjutkan kerja (oleh Bahri, di device mana pun, atau oleh Claude/AI lain di sesi baru).
> **Timpa bagian "Posisi Terkini"** setiap akhir sesi; **tambahkan** satu entri baru di "Riwayat Sesi".
> Untuk AI lain: baca juga **[master prompt](notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md)** (aturan, keputusan, status, sisa pekerjaan sampai live production).

## 🧭 Posisi Terkini (per 2026-10-20)

- **Fase:** **Project 001 (Inti Niaga Baja, website statis) — Tahap 6 selesai (semua 6 tahap rencana).** Yang tersisa adalah **go-live**, dan itu bergantung pada Bahri: data asli (T-034), domain final (T-011), foto/logo (T-018, T-013), serta keputusan commit (T-035). Tujuan: MVP untuk penawaran ke calon klien; Fase 2 (Laravel+Filament) diparkir (T-020).
- **Hasil Tahap 6 (terverifikasi):**
  - Dokumen di `notes/2-organize/projects/`: [panduan deploy](notes/2-organize/projects/001-inti-niaga-baja-panduan-deploy.md), [checklist migrasi](notes/2-organize/projects/001-inti-niaga-baja-checklist-migrasi.md), [checklist go-live](notes/2-organize/projects/001-inti-niaga-baja-checklist-go-live.md) (dipetakan ke OWASP 2021 + kriteria selesai), [daftar data DUMMY](notes/2-organize/projects/001-inti-niaga-baja-daftar-data-dummy.md) (dibuat otomatis: 54 entri, 21 foto `review`, 6 catatan).
  - Alat: `scripts/package-release.ps1` (zip entri `/`, `.htaccess` ikut, `_deploy` tidak, sha256; **menangkap bug zip berbackslash .NET** dan zip terbukti diekstrak benar di Linux), `scripts/verify-live.ps1` (TLS, redirect HTTP/www, header, sitemap/robots, 11 halaman, aset, redirect situs lama; gladi mode demo 30/30), `check-dummy.mjs --md`.
  - **Gladi go-live:** balik semua flag DUMMY pada salinan data → gate lolos, `build:launch` jadi, `robots` Allow+Sitemap, tanpa banner demo/label contoh, HSTS + `upgrade-insecure-requests`, canonical benar, **84 tes lulus pada data bersih**; data asli dipulihkan identik (hash).
  - Perubahan desain: penanda DUMMY dibalik menjadi `"dummy": false` (bukan dihapus); validator testimoni menerima `false`; tes tidak lagi bergantung pada status data contoh (D-015).
  - **Belum terukur:** perilaku di hosting nyata (TLS, LiteSpeed, CDN) dan Lighthouse di domain HTTPS asli.
- **Hasil Tahap 5 (terverifikasi):**
  - **84 tes lulus**; `npm audit` 0; `npm run build` → 49 halaman.
  - **`.htaccess` diuji di Apache 2.4 nyata** (`scripts/verify-htaccess.ps1`): **49/49** — header keamanan + CSP tanpa `unsafe-*`, cache immutable aset ber-hash, redirect URL lama → 301 persis satu lompatan, 410 untuk `/administrator`, HTTP→HTTPS + host kanonik satu lompatan (mode produksi), HSTS, 404 kustom, `.git/.env/.htaccess/_deploy` tak terlayani, listing direktori mati.
  - **Lighthouse mobile** (`scripts/lighthouse.ps1`, build produksi, via `http://localhost`): **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100** pada Beranda, Katalog, Detail Produk, Kontak, Daftar Penawaran, Kalkulator; LCP 1,6–1,9 s, CLS 0, TBT 0 ms. (Perlu diukur ulang di domain HTTPS asli setelah live; INP hanya terukur di data lapangan.)
  - JSON-LD (HardwareStore, Product **tanpa `offers`** untuk harga DUMMY, Article, BreadcrumbList), Open Graph/Twitter (JPEG 1200×630: default + 12 produk), `sitemap.xml` (48 URL), `robots.txt` (Disallow semua di pra-rilis), aset ber-hash (esbuild/Tailwind/sharp).
- **Temuan & perbaikan Tahap 5:** `.card`/`.tile` menimpa latar `.bg-blueprint` (cover artikel & panel hasil kalkulator terang → kontras gagal); CLS 0,084 (katalog) dan 0,223 (kalkulator) karena form/hasil muncul via JS → tinggi dicadangkan; tautan WA tanpa `href` tidak crawlable; regex `.htaccess` untuk nama file ber-hash; pagination Eleventy tidak masuk sitemap (`addAllPagesToCollections`); karakter U+2028 mentah merusak file JS.
- **Yang BELUM ada:** panduan deploy & checklist go-live (Tahap 6); data asli (semua `dummy:true` kecuali WhatsApp 0877-8252-1990); domain final; foto produk milik sendiri; logo vektor; statistik klik WA (butuh server → Fase 2).
- **Gate go-live:** `npm run build:launch` **sengaja gagal** (54 entri DUMMY, 21 gambar `review`, 6 catatan `needsReview`, `SITE_URL` placeholder).
- **Git:** `main` terhubung ke `origin` (`https://github.com/bahrimard/Company-Profile-Static-Website.git`). Commit terakhir ter-push: `5d3b1c0`. **Seluruh pekerjaan project 001 + catatan (sesi #1c–#1i) BELUM di-commit/push** — butuh konfirmasi Bahri (T-035). Identitas git lokal: `bahrimardiansyah`.
- **Yang ditunggu dari Bahri:** review dokumen/alat Tahap 6 (T-033); **data asli** (T-034, blocker utama); domain final (T-011); logo vektor (T-013); foto produk milik sendiri/hak pakai (T-018); crop foto toko (T-027); URL embed peta (T-029); tinjau Kebijakan Privasi (T-026); checklist Fase 2 (T-020); keputusan commit (T-035).
- **Dokumen:** [prompt asli](notes/1-capture/prompts/001-inti-niaga-baja-company-profile.md) · [brief](notes/2-organize/projects/001-inti-niaga-baja.md) · [audit situs lama](notes/2-organize/projects/001-inti-niaga-baja-audit-situs-lama.md) · [rencana Tahap 1](notes/2-organize/projects/001-inti-niaga-baja-rencana-tahap-1.md) · [**master prompt untuk AI lain**](notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md) · [README project](projects/001-inti-niaga-baja/README.md) · keputusan D-001…D-014 di [DECISIONS](notes/DECISIONS.md).

## ▶️ Langkah Berikutnya (urut)

0. **Roadmap lanjutan disetujui arahnya (D-016):** [roadmap evolusi](notes/2-organize/projects/001-inti-niaga-baja-roadmap-evolusi.md) — Fase A restyle → B backoffice Laravel+Filament (VPS) → C manual → D go-live dinamis; go-live statis tetap lebih dulu. **Belum ada fase dikerjakan**; mulai Fase A (A1 audit UX + A2 dua mockup) saat Bahri bilang "gas". Daftar kerja ini sengaja **tidak** di `TODO.md`.
1. Bahri membaca dokumen Tahap 6 dan menyiapkan data asli. Claude dapat **membantu mengisi** `src/_data/*.json` bertahap bila Bahri mengirim datanya (alamat, telepon, jam, produk, harga, area, testimoni nyata, foto), lalu menjalankan `check:dummy` sampai nol.
2. **Go-live** (butuh data asli + domain + konfirmasi Bahri tiap aksi luar), mengikuti [checklist go-live](notes/2-organize/projects/001-inti-niaga-baja-checklist-go-live.md): ganti DUMMY → `package-release.ps1 -Mode launch -SiteUrl …` → backup → unggah → SSL → `verify-live.ps1` → redirect situs lama → Search Console/GBP → ukur ulang di domain asli.
3. Setelah live: pantau 4 minggu ([checklist migrasi](notes/2-organize/projects/001-inti-niaga-baja-checklist-migrasi.md)); tulis Distill/Express; arsipkan brief.
4. Setiap akhir kerja: update `TODO.md`, `HANDOFF.md`, `notes/CHANGELOG.md`, `PROJECT-INDEX.md`.
5. **Tanya Bahri sebelum commit/push/merge apa pun.**

## ⚙️ Cara Resume (project 001)

Prasyarat: **Docker Desktop berjalan** (di laptop ini ada Docker Desktop dan Rancher Desktop; konteks aktif = Docker Desktop). Node tidak dipasang di host. Container `kirana-deployment-*` milik proyek lain Bahri — jangan disentuh.

```bash
cd portfolio/company-profile/projects/001-inti-niaga-baja
cp .env.example .env                           # sekali saja
docker compose up --build                      # http://localhost:8001
docker compose run --rm app npm test           # 84 tes
docker compose run --rm app npm run build      # hasil di ./dist
docker compose run --rm app npm run check:dummy -- --list
docker compose down                            # hentikan
docker compose restart                         # wajib setelah mengubah eleventy.config.js
powershell -File scripts/verify-htaccess.ps1   # uji .htaccess di Apache nyata
powershell -File scripts/lighthouse.ps1        # Lighthouse mobile (image alat ukur dibuat sekali)
```

`img-source/` (foto sumber) tidak ikut git: di mesin baru, unduh ulang dari situs lama atau salin manual dari backup; tanpa itu `npm run images` tidak bisa jalan, tetapi `src/assets/img` hasil olah cukup untuk build.
Resume bersama Claude: buka Claude Code di folder `company-profile/`, lalu bilang "lanjut dari HANDOFF". `CLAUDE.md` terbaca otomatis.

## 🔒 Hal yang Harus Diingat

- **Tidak boleh auto commit / push / merge.** Selalu konfirmasi dulu ke Bahri. Pesan commit **tanpa** trailer Co-Authored-By.
- PAT GitHub di `..\..\.env` (di luar repo, `GITHUB_PAT`): jangan ditampilkan atau ditaruh di remote URL; push memakai env var sementara (D-005).
- **Hanya WhatsApp 0877-8252-1990 yang data ASLI**; yang lain DUMMY.
- Jangan tulis JSON/konfigurasi dengan PowerShell `Set-Content -Encoding UTF8` (BOM). Jangan menulis ` / ` lewat tool Write (karakter mentah merusak JS) — pakai `String.fromCharCode`.
- Jangan commit `img-source/`; putuskan dulu apakah `src/assets/img` ikut di-commit bila repo publik (D-010).
- Domain final belum ada: redirect/`SITE_URL` memakai placeholder `niagabajacisoka.local` dan gate menolak build launch sampai diganti.

## 📜 Riwayat Sesi (terbaru di atas)

### 2026-10-20 — Sesi #1j: Estimasi & roadmap evolusi
- **Dikerjakan:** estimasi (admin lengkap, WordPress vs Laravel, restyle, manual) → keputusan Bahri (Laravel+Filament, restyle dulu, VPS, go-live statis dulu) → dokumen [roadmap evolusi](notes/2-organize/projects/001-inti-niaga-baja-roadmap-evolusi.md).
- **Keputusan:** D-016.
- **Tidak dilakukan:** kode apa pun, commit/push.
- **Lanjut dari:** "gas" Bahri untuk Fase A, atau data asli untuk go-live statis.

### 2026-10-20 — Sesi #1i: Project 001, Tahap 6
- **Dikerjakan:** `package-release.ps1` (menangkap bug zip berbackslash), `verify-live.ps1` (menangkap bug variabel `$home` yang read-only di PowerShell), `check-dummy --md`, 4 dokumen go-live, gladi go-live pada salinan data (data asli dipulihkan identik), perbaikan tes agar tidak bergantung pada status data contoh.
- **Keputusan:** D-015.
- **Tidak dilakukan:** go-live (menunggu data asli/domain), commit/push.
- **Lanjut dari:** review Bahri (T-033) + data asli (T-034).

### 2026-10-20 — Sesi #1h: Project 001, Tahap 5 + master prompt
- **Dikerjakan:** esbuild + pipeline aset ber-hash → JSON-LD, sitemap, robots, OG → `.htaccess` (CSP/header/cache/redirect) + berkas redirect situs lama → uji Apache nyata (49 pemeriksaan) → Lighthouse (alat ukur Docker; diperbaiki sampai 100 di semua halaman) → tes baru (84) → **master prompt untuk AI lain** (atas permintaan Bahri).
- **Keputusan:** D-013, D-014.
- **Tidak dilakukan:** Tahap 6; commit/push.
- **Lanjut dari:** review Bahri (T-030) → Tahap 6.

### 2026-10-20 — Sesi #1f: Project 001, Tahap 4
- **Dikerjakan:** logika murni di `src/lib` (weights, quote-store, rotation, map-url, catalog-filter, area) + tes → modul JS halaman → template (filter katalog, penawaran, kalkulator, cek area, input jumlah) → `products-index.json` → uji di browser (termasuk serangan XSS via localStorage & input area).
- **Bug yang ditemukan & diperbaiki:** dev server tidak melayani passthrough baru; pencarian "hollow" menjaring kategori pipa → hanya nama+merek; validasi URL peta terlalu longgar → path persis `/maps/embed`.
- **Keputusan:** D-012.

### 2026-10-20 — Sesi #1e: Project 001, Tahap 3
- **Dikerjakan:** layout/komponen/halaman publik, shortcode `img`/`icon`, `catalog.js`, tes hasil build, verifikasi visual HP/desktop.
- **Bug diperbaiki:** ikon placeholder (prefix `i-`), tabel varian HP, `&amp;amp;`, header 1024px, SKU jelek, `hidden` kalah oleh `.btn`.
- **Keputusan:** D-011.

### 2026-10-19 — Sesi #1d: Project 001, Tahap 2
- **Dikerjakan:** keputusan D-006…D-010; unduh 33 aset (izin Bahri) + klasifikasi visual; scaffold project; verifikasi paket via npm; data DUMMY (seeder) + skrip validasi/gate/olah gambar; migrasi 4 artikel; 33 tes; pin Tailwind 4.3.0 (`npm audit` 0).

### 2026-10-19 — Sesi #1c: Project 001, Tahap 1
- **Dikerjakan:** assessment prompt → jawaban Bahri → crawl situs lama (read-only) → prompt verbatim + keputusan → brief, audit, rencana.

### 2026-10-19 — Sesi #1b: Git & remote
- **Dikerjakan:** `git init -b main`, remote, `.gitignore`; commit scaffolding; rebase di atas 4 commit remote (README workspace menang); push tanpa force; commit & push update status. **Keputusan:** PAT tidak ditaruh di remote URL (D-005).

### 2026-10-19 — Sesi #1: Scaffolding
- **Dikerjakan:** `company-profile/` di dalam `portfolio/`, semua MD inti, struktur `notes/` (CODE + PARA), template.

<!-- Template entri baru:
### YYYY-MM-DD — Sesi #N: <judul>
- **Dikerjakan:**
- **Keputusan:**
- **Tidak dilakukan / blocker:**
- **Lanjut dari:**
-->
