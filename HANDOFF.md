# HANDOFF — Titik Lanjut Kerja

> Baca file ini pertama kali saat melanjutkan kerja (oleh Bahri, di device mana pun, atau oleh Claude/AI lain di sesi baru).
> **Timpa bagian "Posisi Terkini"** setiap akhir sesi; **tambahkan** satu entri baru di "Riwayat Sesi".
> Untuk AI lain: baca juga **[master prompt](notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md)** (aturan, keputusan, status, sisa pekerjaan sampai live production).

## 🧭 Posisi Terkini (per 2026-10-26)

- **Terbaru (sesi #1m, 2026-10-26): RESTYLE DITERAPKAN (Fase A selesai, D-024).** Bahri memilih Arah 1 + kategori bernomor & lembar ukuran (Arah 2). Situs sebenarnya sekarang: header dengan pencarian, hero terang + kotak cari (`/produk/?q=`), kategori bernomor dengan ilustrasi, tabel "lembar ukuran" + stepper jumlah, bar aksi HP (menggantikan tombol WA melayang), ilustrasi produk WebP (`src/assets/ill/`, sumber `mockups/shared/ill.svg`, `npm run illustrations`). **Terverifikasi:** 94 tes, Apache 49/49, Lighthouse mobile 99–100/100/100/100 (6 halaman), tanpa scroll horizontal 390/1280 px. **Belum:** panel ringkasan penawaran menempel (desktop), foto asli, uji perangkat nyata. Review Bahri = T-040. **Belum di-commit/push** (perubahan kode situs + dokumen). Catatan: sempat tak sengaja men-stage penghapusan `wa-float.njk` (`git rm --cached`); langsung dibatalkan (`git reset`), tidak ada yang ter-stage.

- **Terbaru (2026-10-26, sesi #1l):** (1) **Quotation S dan E** ditambah (generator `quotation/src/build.mjs` + `data.mjs`; A/B/C tidak berubah, terbukti): **S Starter Rp 7,5 jt** (16 halaman, katalog 10 produk, order WA) dan **E Enterprise Rp 70 jt** (= B + toko online Midtrans + digital marketing + SMO 3 bulan; lampiran internal berisi saran payment gateway: Midtrans paling ringan — tanpa biaya setup/bulanan, sandbox gratis; alternatif Duitku/Xendit; harga marketing/SMO = usulan, bukan data pasar). (2) **Fase A (restyle) A1+A2**: [audit UX](notes/2-organize/projects/001-inti-niaga-baja-fase-a-audit-ux.md) + 2 mockup (`projects/001-inti-niaga-baja/mockups/`, server `docker run … node mockups/serve.mjs` → `http://localhost:8090/`) + ilustrasi produk SVG sebagai placeholder prototyping. **Menunggu Bahri memilih arah (T-039).** Situs asli belum diubah; 84 tes tetap lulus. (3) Docker di laptop ini = **Rancher Desktop** (Docker Desktop tidak terpasang): pakai `DOCKER_CONTEXT=default` bila context `desktop-linux` mati. **Belum di-commit** (butuh konfirmasi Bahri).

- **Terbaru (2026-10-25, D-022):** repo dinamis `Company-Profile-Dynamic-Website` sudah ada (clone di sebelah repo ini; bootstrap `85088f5` ter-push). Disusun ulang jadi **workspace per project**: `projects/001-inti-niaga-baja/` (README + `docs/handoff/` + `models/mN-<pola>/` nanti) dan repo ini sebagai **git submodule `upstream/static/`** (bukan salinan). Paket handoff repo ini: branch `docs-ws/dynamic-submodule-layout` → `main`; repo dinamis: branch `chore-ws/static-submodule` → `main`, submodule di-bump ke commit statis yang memuat paket ini. Tidak ada lagi salinan bahan statis di repo dinamis. Catatan baris di bawah tentang "salinan 126/128 file" sudah tidak berlaku.

- **Baru (2026-10-25):** versi dinamis akan dibuat di **repo baru** (D-020). Paket siap pakai di [`handoff/001-inti-niaga-baja-dynamic/`](handoff/001-inti-niaga-baja-dynamic/README.md): master prompt untuk AI lain, data model + kontrak URL, calon `CLAUDE.md`, dan skrip ekspor (sudah diuji: 126 file, 26 tes logika lulus di hasil ekspor). Menunggu Bahri membuat repo `Company-Profile-Dynamic-Website` (kosong, Private) dan clone di sebelah repo ini (T-037), lalu memilih pola arsitektur (T-038). Riset harga hosting portfolio: [hosting-pricing-portfolio.md](notes/2-organize/resources/hosting-pricing-portfolio.md). Paket + riset di-commit `8775446`. **Belum di-commit:** revisi agnostik stack (D-020 butir 4), paket dipindah ke folder per project `handoff/001-inti-niaga-baja-dynamic/`, dan konvensi git per project (D-021: branch `feature-001/create-login`, commit `feat(001): …`) — mulai pekerjaan berikutnya pakai branch.
- **Assessment 2026-10-25:** 84/84 tes, validasi OK, `npm audit` 0, demo 200, `main` = `origin/main` (`fe02893`). Kode statis **selesai**; yang belum hanya go-live (butuh data asli 54 DUMMY, 21 foto `review`, domain, logo).

- **Baru (2026-10-24):** 6 tipe quotation project 001 di [`quotation/`](quotation/README.md) — A.1/A.2 (statis, Rp 15 jt), B.1/B.2 (+ admin Laravel+Filament di VPS, Rp 33 jt), C.1/C.2 (+ admin PHP ringan di shared hosting, Rp 25 jt); x.1 = rincian per fitur + screenshot, x.2 = ringkasan subtotal per halaman; semua ada tech stack. Satu sumber data `quotation/src/data.mjs` → MD + PDF (`src/build-pdf.ps1`). Menunggu review Bahri (T-036). **Permintaan baru Bahri: sistem admin terpisah berbasis REST API** — belum dimulai, menunggu jawaban pertanyaan arsitektur (bertabrakan dengan D-016 Filament).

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
- **Git:** `main` terhubung ke `origin` (`https://github.com/bahrimard/Company-Profile-Static-Website.git`). Pekerjaan 001 Tahap 1–6 + roadmap sudah di-push (`6958f59`). Sesi #1k: `46116da` (quotation + dokumentasi CODE) dan `0b9facd` (demo Cloudflare Pages) **sudah ter-push** (2026-10-24). Di laptop ini (user `Mardiansyah Bahri`) push memakai login Git Credential Manager yang tersimpan (`git push origin main`); file PAT D-005 (`C:\Users\mardi\…`) tidak ada di sini. `.claude/` sengaja tidak di-commit. Identitas git: laptop ini tanpa `user.name/email` — commit memakai `-c user.name=bahrimardiansyah -c user.email=bahrimardiansyah@gmail.com` (sama dengan commit sebelumnya).
- **Demo publik (2026-10-24):** **https://inti-niaga-baja-demo.pages.dev** (Cloudflare Pages, mode demo, `noindex` di meta + header, `robots.txt` Allow agar noindex terbaca). Deploy ulang: `powershell -File projects/001-inti-niaga-baja/scripts/deploy-cloudflare.ps1 -Deploy` (kredensial di `.env` root, di-ignore; **konfirmasi Bahri tiap deploy**). D-019.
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

### 2026-10-26 — Sesi #1l: Quotation S/E, riset gateway, Fase A (audit + mockup)
- **Dikerjakan:** pull 9 commit remote (ff-only), stash lokal di-drop atas perintah Bahri; riset payment gateway (halaman resmi Midtrans/Duitku/Xendit); tipe quotation S dan E (+PDF); ilustrasi produk SVG; audit UX; 2 mockup (desktop+HP, tanpa overflow); dokumen roadmap ditandai A1 selesai.
- **Keputusan:** belum ada keputusan formal baru (arah visual menunggu Bahri; arsitektur dinamis masih T-038/D-018).
- **Tidak dilakukan:** commit/push; perubahan situs asli; verifikasi KYC/aktivasi gateway, domain Snap.js untuk CSP (ditandai belum terverifikasi).
- **Lanjut dari:** Bahri memilih arah (T-039) → A3–A7.

### 2026-10-25 — Sesi #1l: Paket handoff repo dinamis + assessment
- **Dikerjakan:** saran repo baru vs fork → D-020; paket `handoff/001-inti-niaga-baja-dynamic/` (README, MASTER-PROMPT, DATA-MODEL, CLAUDE.template, `export-to-new-repo.ps1` + uji); assessment kondisi repo (tes, validasi, audit, DUMMY, demo, git). Riset harga hosting dikerjakan di session terpisah → `notes/2-organize/resources/hosting-pricing-portfolio.md`.
- **Keputusan:** D-020.
- **Tidak dilakukan:** membuat repo baru, memutuskan arsitektur (D-018 masih PROPOSED), commit/push.
- **Lanjut dari:** T-037 (repo baru + ekspor), T-038 (arsitektur), T-035 (commit), atau data asli untuk go-live statis (T-034).

### 2026-10-24 — Sesi #1k: Quotation harga project 001
- **Dikerjakan:** assessment halaman & fitur project 001 → penawaran harga di `quotation/` (MD + PDF + sumber HTML + `build-pdf.ps1`). Biaya per halaman & per fitur + fondasi + teknis; Opsi A exclude hosting Rp 15.000.000, Opsi B include hosting tahun-1 Rp 16.400.000.
- **Lanjutan sesi yang sama:** dev server dijalankan (Docker) → 24 screenshot otomatis → generator 6 tipe quotation (A.1/A.2 statis, B.1/B.2 Laravel+Filament VPS, C.1/C.2 PHP shared hosting) + tech stack → dokumentasi CODE lengkap: Capture ([permintaan verbatim](notes/1-capture/prompts/001-inti-niaga-baja-quotation-requests.md), INBOX, IDEAS I-002/I-003), Organize ([quotation 001](notes/2-organize/projects/001-inti-niaga-baja-quotation.md), [quotation-toolkit](notes/2-organize/resources/quotation-toolkit.md), D-017, D-018 PROPOSED), Distill (L-011…L-016 + [catatan L-011](notes/3-distill/L-011-quotation-satu-sumber-data.md)), Express (E-001…E-003 + [draft E-002](notes/4-express/001-quotation-toolkit-outline.md)).
- **Keputusan:** D-017; D-018 PROPOSED (admin REST API).
- **Tidak dilakukan:** cek harga hosting provider terkini, sistem admin REST API (menunggu jawaban arsitektur D-018), commit/push.
- **Lanjut dari:** review Bahri (T-036); jawaban D-018 (default diajukan: Laravel API + Sanctum, admin Vue 3 + Vite, situs publik tetap statis rebuild dari API, project baru 002).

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
