# CHANGELOG

> Riwayat perubahan workspace, terbaru di atas. Format: tanggal → apa yang berubah → file terkait.
> Catatan: bukan git log; ini ringkasan manusiawi.

## 2026-10-25 (sesi #1l lanjutan 4 — aturan larangan hapus branch, belum di-commit)
### Diubah
- Aturan baru D-023: branch tidak pernah dihapus (lokal/remote, termasuk "delete branch after merge" di PR/MR); hapus hanya atas permintaan Bahri + konfirmasi ulang "ya"/"yes". Ditulis di `CLAUDE.md` (1b), `notes/WORKFLOW.md` §1, `git-conventions.md`, master prompt statis, paket handoff (`CLAUDE.template.md`, `MASTER-PROMPT.md`), dan disalin ke repo dinamis (`CLAUDE.md`, `docs/GIT-CONVENTIONS.md`, `projects/001-…/docs/handoff/MASTER-PROMPT.md`).

## 2026-10-25 (sesi #1l lanjutan 3 — repo dinamis per project + submodule)
### Diubah
- Paket `handoff/001-inti-niaga-baja-dynamic/` (D-022): repo dinamis = workspace per project, banyak model (`models/mN-<pola>/`, kode git `001-mN`), repo statis sebagai submodule `upstream/static/`. `export-to-new-repo.ps1` ditulis ulang: hanya menyalin 6 dokumen hidup (CLAUDE.md, GIT-CONVENTIONS, README project, 3 dokumen handoff) + mencetak perintah submodule; tidak lagi menyalin data/aset/dokumen legacy. MASTER-PROMPT/DATA-MODEL merujuk `upstream/static/…`; tambah §5.0 (model mana?).
- Baru: `PROJECT-README.template.md` (peta bahan di submodule + tabel model).
- `git-conventions.md` (kode `NNN-mN`, bump submodule), DECISIONS (D-022), README peta, HANDOFF, TODO.
### Repo dinamis (branch `chore-ws/static-submodule` → `main`)
- Hapus salinan `docs/handoff`, `docs/legacy`, `seed/`; tambah submodule `upstream/static`, `projects/001-inti-niaga-baja/{README.md,docs/handoff/}`; `CLAUDE.md` & `docs/GIT-CONVENTIONS.md` diperbarui.

## 2026-10-25 (sesi #1l lanjutan 2 — konvensi git & handoff per project, di-commit `1cd6875`, `263b673`)
### Ditambahkan
- `notes/2-organize/resources/git-conventions.md` (D-021): branch `<jenis>-<kode>/<deskripsi>` (mis. `feature-001/create-login`), commit `<type>(<kode>): …`, tag `<kode>-v<semver>`, kode `ws` untuk workspace.
- `handoff/README.md` — indeks paket handoff per project.
### Diubah
- `handoff/dynamic-repo/` → **`handoff/001-inti-niaga-baja-dynamic/`** (semua rujukan diperbarui); skrip ekspor ikut menyalin konvensi git ke `docs/GIT-CONVENTIONS.md` repo baru; MASTER-PROMPT & CLAUDE.template memakai konvensi itu.
- `CLAUDE.md` §3, `notes/WORKFLOW.md` §1 (konvensi git + handoff per project), README (peta), DECISIONS (D-021), TODO, HANDOFF.

## 2026-10-25 (sesi #1l lanjutan — handoff dibuat agnostik stack, belum di-commit)
### Diubah
- `handoff/001-inti-niaga-baja-dynamic/MASTER-PROMPT.md`: peran tidak terikat stack; §5.1 jadi 3 pola arsitektur (monolit server-rendered, API-first modular monolith + frontend terpisah [default], microservices) + usulan batas modul/service; §5.2 tambah target hosting & struktur monorepo; tahap 0/1/3/6/8 dan kriteria selesai tanpa asumsi Laravel/VPS (audit dependensi per stack, OWASP API, BOLA).
- `CLAUDE.template.md` (prinsip + "stack belum dipilih"), `DATA-MODEL.md` (agnostik DB, kolom modul pemilik data), `README.md` handoff, `export-to-new-repo.ps1` (ikut menyalin `hosting-pricing-portfolio.md`; diuji ulang: 127 file).
- DECISIONS D-020 butir (4), TODO T-038, HANDOFF.

## 2026-10-25 (sesi #1l — paket handoff repo dinamis + assessment, di-commit `8775446`)
### Ditambahkan
- `handoff/dynamic-repo/` — paket untuk memulai versi dinamis 001 di repo baru (D-020): `README.md` (cara pindah), `MASTER-PROMPT.md` (aturan, keputusan terbawa, keputusan arsitektur yang masih terbuka D-016 vs D-018 + 3 opsi, urutan kerja Tahap 0–8, kriteria selesai), `DATA-MODEL.md` (kontrak URL + peta 14 file JSON → tabel + aturan seeder), `CLAUDE.template.md`, `export-to-new-repo.ps1`.
### Diverifikasi
- Assessment kondisi: `npm test` 84/84, `validate` OK, `npm audit` 0, `check:dummy` = 54 DUMMY + 21 gambar `review` + 6 `needsReview`; demo Cloudflare Pages 200; `main` sejajar `origin/main`.
- `export-to-new-repo.ps1` diuji ke folder temp: 126 file tersalin, `SOURCE.md` tanpa BOM berisi commit asal, jalankan ulang → berhenti karena bentrok (tanpa menimpa), tujuan di dalam repo → ditolak; 26 tes logika referensi lulus di folder hasil ekspor.
### Diubah
- README (peta `handoff/` + resource harga hosting), DECISIONS (D-020), TODO (T-035 diperbarui, T-037, T-038), HANDOFF, master prompt statis (status git).

## 2026-10-25 (riset harga hosting portfolio, belum di-commit)
### Ditambahkan
- `notes/2-organize/resources/hosting-pricing-portfolio.md` — perbandingan biaya hosting semua portfolio (statis / monolit Laravel / microservices): Cloudflare (Workers Free vs Paid $5, D1, KV, R2, Queues, DO, Hyperdrive, Containers), Hostinger ID (shared, Cloud, VPS KVM, promo vs perpanjangan), alternatif gratis (Oracle Always Free, GitHub Pages, Render, Fly.io, Koyeb, Neon, Supabase, Turso). Harga dicek ke halaman resmi 2026-10-25, kurs asumsi Rp18.000/USD.
### Catatan
- Rekomendasi: statis tetap Cloudflare Pages; dinamis Oracle Always Free + Cloudflare di depan (gratis) atau Hostinger KVM 1 (Rp116.900/bln promo → Rp193.900). Belum dijadikan keputusan di DECISIONS.md. `quotation/` tidak diubah.

## 2026-10-24 (sesi #1k lanjutan — demo publik Cloudflare Pages, belum di-commit)
### Ditambahkan
- `projects/001-inti-niaga-baja/scripts/cloudflare-pages.mjs` (build → `_headers` dari `.htaccess`, `_redirects` dari `redirects.json`, robots `Allow` + noindex) dan `scripts/deploy-cloudflare.ps1` (build demo, cek token, deploy via Wrangler `4.149.0` di Docker).
- Demo live **https://inti-niaga-baja-demo.pages.dev** (project Cloudflare Pages `inti-niaga-baja-demo`). Keputusan D-019; pelajaran L-017, L-018.
### Diverifikasi
- Simulator `wrangler pages dev` lalu situs live: 14 URL 200, 404 kustom, `.htaccess`/`_deploy`/`_headers`/`_redirects` 404, redirect 301 lama, HTTP→HTTPS, 7 header keamanan (CSP ketat), `X-Robots-Tag: noindex` di halaman & gambar, meta noindex 49/49, kalkulator + link WA berfungsi, console tanpa error.
### Catatan
- Commit `46116da` belum ter-push (laptop ini belum login GitHub). Kredensial Cloudflare di `.env` root (di-ignore), tidak pernah ditampilkan.

## 2026-10-24 (sesi #1k — quotation harga project 001, belum di-commit)
### Ditambahkan
- `quotation/` — penawaran harga website Inti Niaga Baja: `QUO-INB-2026-10-001.md` (rincian per halaman & per fitur, opsi include/exclude hosting, lampiran internal), `QUO-INB-2026-10-001.pdf` (versi klien, tanpa lampiran internal), `quotation.html` (sumber PDF), `build-pdf.ps1` (PDF via Edge headless).
- Revisi: screenshot halaman & fitur (`quotation/screenshots/`, 24 gambar, diambil dari dev server lokal oleh `capture-screenshots.ps1` via Edge headless/DevTools Protocol) ditempel per halaman di MD & PDF (PDF kini 14 halaman, ± 2,6 MB). `.claude/launch.json` untuk menjalankan dev server dari Claude.
- Revisi 2: generator `quotation/src/{data.mjs,build.mjs,build-pdf.ps1}` menghasilkan 6 tipe (A.1, A.2, B.1, B.2, C.1, C.2) MD + PDF dari satu sumber data, plus bagian **Tech Stack** di semua tipe dan `quotation/README.md`. File lama `QUO-INB-2026-10-001.{md,pdf}` + `quotation.html` diganti `…-A1.*`; skrip dipindah ke `quotation/src/`.
- Dokumentasi CODE untuk kerjaan hari ini: `1-capture/prompts/001-inti-niaga-baja-quotation-requests.md` (verbatim), INBOX & IDEAS (I-002, I-003); `2-organize/projects/001-inti-niaga-baja-quotation.md`, `2-organize/resources/quotation-toolkit.md`, D-017, D-018 (PROPOSED); LEARNINGS L-011…L-016 + `3-distill/L-011-quotation-satu-sumber-data.md`; EXPRESS-PIPELINE E-001…E-003 + `4-express/001-quotation-toolkit-outline.md`.
### Diubah
- README (peta file: quotation & catatan baru), brief 001 (tautan quotation, catatan Distill/Express), HANDOFF, TODO (T-036).
### Catatan
- Harga pengembangan (exclude / include hosting th-1): A Rp 15 jt / 16,4 jt · B Rp 33 jt / 38,5 jt · C Rp 25 jt / 26,8 jt. Harga hosting/VPS perkiraan, belum dicek ke provider. Sistem admin REST API belum dimulai (D-018 PROPOSED). Tidak ada commit/push.

## 2026-10-26 (sesi #1m — restyle situs (Fase A3–A7), belum di-commit)
### Ditambahkan
- `src/assets/ill/` (14 WebP ber-hash) + `src/_data/illustrations.json` + `scripts/build-illustrations.mjs` (`npm run illustrations`); shortcode `illo`; `src/_includes/partials/action-bar.njk`; ikon `u-truck`; `mockups/` (arah 1 & 2, sprite, server, `shoot.ps1`).
- Token `--color-bg/--color-line/--color-steel-500`, bayangan; komponen `.search-field/.search-big/.quick-chip/.hero-light/.illo-card/.float-badge/.cat-card/.price-from/.qty/.action-bar`.
- Tes: 7 pasangan kontras + 3 tes situs (pencarian header & bar aksi, ilustrasi, hero/kategori/stepper) → 94.
- `notes/2-organize/projects/assets/001-restyle/` (sebelum/sesudah), D-024, TODO T-040.
### Diubah
- Header (pencarian `<details>`), beranda (hero terang, strip keunggulan, kategori bernomor), kartu produk, detail produk (ilustrasi, harga "Mulai", stepper, tombol), page-head/CTA/404/artikel (kepala terang), tabel ukuran ("lembar ukuran"), `product-page.js` (stepper), `catalog.js` (field `illo`, `num`).
- `quotation/screenshots/` (24 file) dipotret ulang dari situs yang sudah di-restyle (skrip `capture-screenshots.ps1` tidak perlu diubah); 10 quotation (MD + PDF) dibangun ulang, angka harga tidak berubah (A 15 jt, C 25 jt, B 33 jt, S 7,5 jt, E 70 jt).
### Dihapus
- `src/_includes/partials/wa-float.njk` (diganti bar aksi).
### Diverifikasi
- 94 tes lulus; Apache 49/49; Lighthouse mobile Perf 99–100, A11y/BP/SEO 100 (6 halaman); tanpa scroll horizontal 390 & 1280 px. Percobaan SVG langsung di kartu menurunkan katalog ke Perf 93 → diganti WebP.
### Catatan
- Ilustrasi = placeholder. Panel ringkasan penawaran desktop ditunda. Tidak ada commit/push.

## 2026-10-26 (sesi #1l — quotation S/E + Fase A, belum di-commit)
### Ditambahkan
- `quotation/`: tipe **S.1/S.2** (Starter, Rp 7,5 jt) dan **E.1/E.2** (toko online + payment gateway + digital marketing + SMO, Rp 70 jt) — MD + PDF; `data.mjs` (blok tier), `build.mjs` (jalur S/E, bagian ekstra E, lampiran internal gateway), README.
- `projects/001-inti-niaga-baja/mockups/`: `index.html`, arah 1 (`d1/`) dan arah 2 (`d2/`) untuk Beranda + Detail produk, `shared/ill.svg` (ilustrasi produk), `shared/icons.svg`, `build-ill.mjs`, `serve.mjs`, `shoot.ps1` (screenshot via DevTools Protocol).
- `notes/2-organize/projects/001-inti-niaga-baja-fase-a-audit-ux.md`; TODO T-039.
### Diubah
- Roadmap evolusi (A1 selesai, A2 menunggu pilihan), `quotation/src/build-pdf.ps1` (catatan pemakaian `-Only`), HANDOFF, TODO (T-036).
### Diverifikasi
- Quotation A/B/C identik dengan sebelumnya (angka tidak berubah); PDF S/E terbuat; tampilan mockup di 1280 px dan 390 px tanpa scroll horizontal; 84 tes lulus. 
### Catatan
- Harga marketing/SMO dan estimasi waktu E adalah usulan; KYC/aktivasi payment gateway belum terverifikasi. Tidak ada commit/push.

## 2026-10-20 (sesi #1j — roadmap evolusi, belum di-commit)
### Ditambahkan
- `notes/2-organize/projects/001-inti-niaga-baja-roadmap-evolusi.md` — roadmap restyle → backoffice (Laravel + Filament, VPS) → manual → go-live dinamis, dengan estimasi, kriteria selesai, risiko, pertanyaan terbuka.
- Keputusan D-016.
### Diubah
- Brief 001 (tautan + baris Fase 2), HANDOFF. `TODO.md` sengaja tidak diubah (permintaan Bahri).
### Catatan
- Hanya dokumen; belum ada kode. Tidak ada commit/push.

## 2026-10-20 (sesi #1i — project 001 Tahap 6, belum di-commit)
### Ditambahkan
- `notes/2-organize/projects/`: `001-inti-niaga-baja-panduan-deploy.md`, `…-checklist-migrasi.md`, `…-checklist-go-live.md`, `…-daftar-data-dummy.md` (dibuat otomatis).
- `scripts/package-release.ps1` (zip rilis + sha256 + htaccess situs lama; entri `/`), `scripts/verify-live.ps1` (verifikasi domain asli + redirect situs lama), `check-dummy.mjs --md --out=` (daftar DUMMY sebagai Markdown).
- Keputusan D-015.
### Diubah
- Penanda DUMMY dibalik menjadi `false` (bukan dihapus); validator testimoni menerima `false`; tes gate/data/JSON-LD tidak lagi bergantung pada status data contoh.
- `CONTENT-GUIDE.md`, README project dan root, master prompt, HANDOFF, TODO.
### Diverifikasi
- Zip demo diekstrak di Linux (Alpine) dengan struktur & `.htaccess` utuh; `verify-live.ps1` mode demo terhadap Apache lokal 30/30; **gladi go-live** (balik semua DUMMY di salinan data → `check:dummy` nol, `build:launch` lolos, `robots` Allow+Sitemap, tanpa banner demo, HSTS+upgrade-insecure, canonical benar, 84 tes lulus) lalu data asli dipulihkan identik (hash).
### Catatan
- Perilaku di hosting nyata (TLS, LiteSpeed, CDN) dan Lighthouse di domain HTTPS asli belum terukur. Tidak ada commit/push.

## 2026-10-20 (sesi #1g — project 001 Tahap 5, belum di-commit)
### Ditambahkan
- `scripts/assets.mjs` (CSS Tailwind + JS esbuild ber-hash, code-splitting), dev dependency `esbuild@0.28.2` (MIT); `build-images.mjs` menghasilkan WebP ber-hash + gambar Open Graph JPEG (`ogImages.json`).
- `src/lib/jsonld.js` + shortcode `ldLocal/ldBreadcrumb/ldProduct/ldArticle` (HardwareStore, Product tanpa `offers` untuk harga DUMMY, Article, BreadcrumbList).
- Templat `sitemap.xml`, `robots.txt` (noindex saat pra-rilis), `.htaccess` (CSP, header keamanan, cache immutable, paksa HTTPS + host kanonik di produksi, blok dotfile/_deploy, redirect lama), `_deploy/htaccess-situs-lama.txt`.
- Tes: `jsonld.test.mjs`, 8 tes build baru (OG, JSON-LD, sitemap, `.htaccess`, aset ber-hash) → total 84.
- Alat ukur: `scripts/verify-htaccess.ps1` + `apache-test.conf` (Apache 2.4 nyata, 49 pemeriksaan), `scripts/lighthouse.ps1` + `lighthouse.sh` + `lighthouse.Dockerfile`.
- Keputusan D-013, D-014.
### Diubah
- `base.njk` (OG + Twitter, CSS/JS ber-hash), katalog (ruang form dicadangkan → CLS 0), `.tile` tanpa latar bawaan (cover artikel gelap kembali), tautan WA awal selalu punya `href` (crawlable).
- `notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md` — prompt master untuk AI lain (aturan, konteks, keputusan, status, sisa pekerjaan sampai live production). Atas permintaan Bahri.
- `scripts/lighthouse.Dockerfile` (image alat ukur Chromium + Lighthouse, sekali bangun).
### Diperbaiki setelah pengukuran
- `.card` didefinisikan sebelum `.bg-blueprint` (panel hasil kalkulator & kartu visi gelap kembali, kontras lolos); tinggi kalkulator dicadangkan (CLS 0,223 → 0); href tautan penawaran tidak lagi dihapus (SEO 92 → 100).
- Hasil akhir Lighthouse mobile 6 halaman: 100/100/100/100.
### Catatan
- `src/lib/` tidak lagi disalin ke `dist/lib`; dibundel ke JS. Tidak ada commit/push.

## 2026-10-20 (sesi #1f — project 001 Tahap 4, belum di-commit)
### Ditambahkan
- `src/lib/`: `weights.js`, `quote-store.js`, `rotation.js`, `map-url.js`, `catalog-filter.js`, `area.js` (logika murni, dipakai browser lewat `/lib/`).
- `src/assets/js/`: `site.js` (entry), `store`, `badge`, `toast`, `wa-page`, `catalog-page`, `product-page`, `quote-page`, `calc-page`, `area-page`, `map-page`.
- Halaman `/kalkulator-berat/`; partial `area-check`; `products-index.json.njk` (→ `/assets/products-index.json`).
- Template: filter+pagination katalog, input jumlah per ukuran, Daftar Penawaran lengkap (form, cetak/PDF, salin pesan), toast, tautan kalkulator (footer & beranda).
- CSS: `.input`, `.toast`, `.print-only`; template WA `area` & `calc`; 5 pasangan kontras baru; tes `logic.test.mjs` (21) + 3 tes build → total 76.
- Keputusan D-012.
### Diubah
- `validate-data` memakai `isAllowedMapUrl` (path persis `/maps/embed`); pencarian katalog hanya nama+merek; README/CONTENT-GUIDE/HANDOFF/TODO.
### Catatan
- Dev server perlu `docker compose restart` setelah mengubah `eleventy.config.js`. Tidak ada commit/push.

## 2026-10-20 (sesi #1e — project 001 Tahap 3, belum di-commit)
### Ditambahkan
- Layout `base`/`article`, partial header/footer/wa-float/product-card/article-card/article-cover/breadcrumb/page-head/cta-band.
- Halaman: beranda, tentang-kami, produk (katalog + 28 detail), kategori (7), galeri, artikel (daftar + 4), kontak, kebijakan-privasi, daftar-penawaran (cangkang), 404.
- `src/_data/catalog.js`, `nav.json`; `src/assets/icons.svg` (sprite ikon); komponen CSS + token status stok di `main.css`.
- Shortcode `img` & `icon`, filter `rupiah/dateId/waUrl/sanitize/excerpt/...` di `eleventy.config.js`.
- `tests/site.test.mjs` (hasil build) + 10 pasangan kontras baru → total 55 tes.
- Keputusan D-011.
### Diubah
- Artikel dipindah ke `src/artikel/posts/` (front matter: `summary`, `cover`; tanpa `image`); gambar AI → `use: "no"`; SKU seeder lebih rapi (re-seed); validator menambah aturan artikel.
- Docs: README (peta), HANDOFF, TODO, CLAUDE, PROJECT-INDEX, README/CONTENT-GUIDE project.
### Catatan
- Belum ada JS interaktif; tidak ada commit/push.

## 2026-10-19 (sesi #1d — project 001 Tahap 2, belum di-commit)
### Ditambahkan
- `projects/001-inti-niaga-baja/`: Docker dev lokal (Dockerfile, compose, .dockerignore, .env.example), `package.json` + `package-lock.json` (versi terverifikasi npm), `eleventy.config.js`, `.gitignore`, `.gitattributes`, `README.md`, `CONTENT-GUIDE.md`.
- `src/_data/*.json` (site, categories, products [28 produk/79 varian DUMMY], services, serviceAreas, advantages, testimonials, about, gallery, redirects, images) + `env.js`; `src/artikel/` (4 artikel migrasi); `src/lib/` (wa, format, text); `src/assets/css/main.css` (token + font-face); `src/index.njk` (placeholder).
- `scripts/`: seed-dummy, validate-data, check-dummy (gate go-live), build-images, sample-logo-colors.
- `tests/`: 33 tes (lib, kontras WCAG, data & gate).
- `img-source/` (33 foto sumber + manifest; tidak di-commit) dan 27 gambar WebP hasil olah di `src/assets/img/`.
- Keputusan D-008, D-009, D-010; revisi D-006.
### Diubah
- `README` (peta file project 001), `CLAUDE`, `HANDOFF`, `TODO`, `PROJECT-INDEX`, `docker-conventions`, `WORKFLOW`, `LEARNINGS` (L-004…L-007), brief/audit/rencana 001.
### Catatan
- Tahap 2 hanya setup/data/aset. Tidak ada halaman publik. Tidak ada commit/push.

## 2026-10-19 (sesi #1c — project 001, belum di-commit)
### Ditambahkan
- `notes/1-capture/prompts/001-inti-niaga-baja-company-profile.md` (prompt verbatim + keputusan Bahri).
- `notes/2-organize/projects/001-inti-niaga-baja.md` (brief), `...-audit-situs-lama.md`, `...-rencana-tahap-1.md`.
### Diubah
- `PROJECT-INDEX` (baris 001), `DECISIONS` (D-006, D-007), `CLAUDE`, `README` (peta + pengecualian Docker), `docker-conventions`, `projects/README`, `TODO`, `HANDOFF`, `WORKFLOW`, `LEARNINGS`.
### Catatan
- Crawl situs lama hanya baca; tidak ada aset diunduh. Tidak ada kode project.

## 2026-10-19
### Ditambahkan
- Folder `portfolio/company-profile/` beserta `projects/` dan `notes/`.
- Root: `README.md` (dengan peta file), `CLAUDE.md`, `TODO.md`, `HANDOFF.md`.
- `notes/`: `README`, `00-code-framework`, `WORKFLOW`, `DECISIONS`, `CHANGELOG`, `GLOSSARY`.
- `notes/1-capture/`: `INBOX`, `IDEAS`, `prompts/_TEMPLATE`.
- `notes/2-organize/`: `PROJECT-INDEX`, `areas/*` (2 file), `resources/docker-conventions` (draft), `archive/ARCHIVE-LOG`.
- `notes/3-distill/LEARNINGS`, `notes/4-express/EXPRESS-PIPELINE`.
- `notes/templates/`: `project-brief`, `project-readme`, `adr`, `learning-note`.

- `.gitignore` root.
- Git repo di-init (`main`) + remote `origin` GitHub (atas arahan Bahri).

- Commit pertama (scaffolding) atas persetujuan Bahri; identitas git lokal diset.

### Catatan
- Push ke `origin/main` berhasil setelah rebase di atas 4 commit remote (konflik `README.md` → versi workspace; versi template remote tersimpan di history). Tanpa force-push.
- Belum ada project di `projects/`.
