# Company Profile Portfolio

Kumpulan **portfolio project bertema Company Profile** (website profil perusahaan) untuk personal improvement. Setiap project dibangun dari sebuah prompt, dikemas dengan **Docker** (kecuali project menyatakan lain, mis. 001: statis untuk shared hosting), dan didokumentasikan memakai **CODE Framework** (*Building a Second Brain* — Tiago Forte).

- **Pemilik:** Bahri
- **Status:** 🟡 Project 001 (Inti Niaga Baja, website statis) — **Tahap 6 selesai** (panduan deploy, checklist migrasi & go-live, daftar DUMMY, alat rilis; 49 halaman, 84 tes lulus, Lighthouse mobile 100/100/100/100, `.htaccess` terverifikasi di Apache nyata); **menunggu data asli, domain final, dan foto dari Bahri** untuk go-live. Untuk AI/sesi lain: [master prompt](notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md) (lihat [HANDOFF.md](HANDOFF.md))
- **Dibuat:** 2026-10-19
- **Remote:** https://github.com/bahrimard/Company-Profile-Static-Website.git (branch `main`)

---

## Mulai dari mana?

| Kamu ingin… | Buka |
|---|---|
| Lanjut kerja / resume | [HANDOFF.md](HANDOFF.md) |
| Lihat daftar tugas | [TODO.md](TODO.md) |
| Paham aturan main & konteks (untuk Claude) | [CLAUDE.md](CLAUDE.md) |
| Daftar project yang ada | [notes/2-organize/projects/PROJECT-INDEX.md](notes/2-organize/projects/PROJECT-INDEX.md) |
| Cara kerja & konvensi | [notes/WORKFLOW.md](notes/WORKFLOW.md) |
| Penjelasan CODE Framework di folder ini | [notes/00-code-framework.md](notes/00-code-framework.md) |

## Cara menjalankan sebuah project

Setiap project berdiri sendiri di `projects/NNN-slug/` dan punya README sendiri. Pola umum (project berbasis Docker):

```bash
cd projects/<NNN-slug>
cp .env.example .env
docker compose up --build
```

Prasyarat: Docker Desktop (atau Docker Engine + Compose v2). Port tiap project terdaftar di `PROJECT-INDEX.md`.
**001-inti-niaga-baja** adalah website statis: Docker hanya untuk development/build lokal (`docker compose up --build` → http://localhost:8001); produksi = upload isi `dist/` ke shared hosting, tanpa Docker. Lihat [README project](projects/001-inti-niaga-baja/README.md).

## Aturan penting

- ❌ **Tidak ada auto commit / push / merge.** Semua aksi git harus dikonfirmasi pemilik dulu.
- 🔐 Jangan commit `.env` atau secret apa pun; pakai `.env.example`.
- 🐳 Setiap project wajib bisa jalan lokal dengan `docker compose up --build`. Target produksi boleh berbeda (001: shared hosting statis tanpa Docker — D-006).

---

## 🗺️ Peta File & Folder

```
company-profile/
├── .gitignore
├── README.md
├── CLAUDE.md
├── TODO.md
├── HANDOFF.md
├── projects/
│   ├── README.md
│   └── 001-inti-niaga-baja/
│       ├── README.md
│       ├── CONTENT-GUIDE.md
│       ├── Dockerfile
│       ├── docker-compose.yml
│       ├── .dockerignore
│       ├── .env.example
│       ├── .gitignore
│       ├── .gitattributes
│       ├── package.json
│       ├── package-lock.json
│       ├── eleventy.config.js
│       ├── src/
│       │   ├── index.njk, tentang-kami.njk, galeri.njk, kontak.njk, kalkulator-berat.njk,
│       │   │   daftar-penawaran.njk, kebijakan-privasi.njk, 404.njk   (halaman publik)
│       │   ├── products-index.json.njk (indeks SKU untuk validasi Daftar Penawaran)
│       │   ├── sitemap.xml.njk, robots.txt.njk, htaccess.njk,
│       │   │   deploy-redirect-situs-lama.njk                         (SEO teknis, header keamanan, redirect)
│       │   ├── produk/                (index.njk = katalog; product.njk = detail per produk)
│       │   ├── kategori/              (category.njk = halaman per kategori)
│       │   ├── artikel/               (index.njk = daftar; posts/ = 4 artikel .md + posts.json)
│       │   ├── _includes/             (layouts/base.njk, layouts/article.njk, partials/*.njk)
│       │   ├── _data/                 (site, nav, categories, products, services, serviceAreas,
│       │   │                           advantages, testimonials, about, gallery, redirects,
│       │   │                           images, imageSizes, ogImages — .json — serta catalog.js dan env.js)
│       │   ├── lib/                   (logika murni, dipakai build DAN browser: wa, format, text,
│       │   │                           weights, quote-store, rotation, map-url, catalog-filter, area;
│       │   │                           jsonld = khusus build)
│       │   └── assets/                (css/main.css, icons.svg, img/ hasil olah, js/ modul halaman)
│       ├── scripts/                   (seed-dummy, validate-data, check-dummy, build-images,
│       │                               sample-logo-colors, assets — .mjs;
│       │                               package-release.ps1, verify-live.ps1,
│       │                               verify-htaccess.ps1 + apache-test.conf,
│       │                               lighthouse.ps1 + lighthouse.sh + lighthouse.Dockerfile)
│       ├── tests/                     (lib, logic, contrast, data, jsonld, site — .test.mjs)
│       └── img-source/                (foto sumber, TIDAK di-commit)
└── notes/
    ├── README.md
    ├── 00-code-framework.md
    ├── WORKFLOW.md
    ├── DECISIONS.md
    ├── CHANGELOG.md
    ├── GLOSSARY.md
    ├── 1-capture/
    │   ├── INBOX.md
    │   ├── IDEAS.md
    │   └── prompts/
    │       ├── _TEMPLATE.md
    │       └── 001-inti-niaga-baja-company-profile.md
    ├── 2-organize/
    │   ├── projects/
    │   │   ├── PROJECT-INDEX.md
    │   │   ├── 001-inti-niaga-baja.md
    │   │   ├── 001-inti-niaga-baja-audit-situs-lama.md
    │   │   ├── 001-inti-niaga-baja-rencana-tahap-1.md
    │   │   ├── 001-inti-niaga-baja-roadmap-evolusi.md
    │   │   ├── 001-inti-niaga-baja-master-prompt.md
    │   │   ├── 001-inti-niaga-baja-panduan-deploy.md
    │   │   ├── 001-inti-niaga-baja-checklist-migrasi.md
    │   │   ├── 001-inti-niaga-baja-checklist-go-live.md
    │   │   └── 001-inti-niaga-baja-daftar-data-dummy.md
    │   ├── areas/
    │   │   ├── personal-improvement.md
    │   │   └── docker-and-devops.md
    │   ├── resources/
    │   │   └── docker-conventions.md
    │   └── archive/
    │       └── ARCHIVE-LOG.md
    ├── 3-distill/
    │   └── LEARNINGS.md
    ├── 4-express/
    │   └── EXPRESS-PIPELINE.md
    └── templates/
        ├── project-brief.md
        ├── project-readme.md
        ├── adr.md
        └── learning-note.md
```

### Root

| File | Deskripsi singkat |
|---|---|
| [.gitignore](.gitignore) | Aturan file yang tidak di-track git (terutama `.env*` kecuali `.env.example`) |
| [README.md](README.md) | Pintu masuk, cara jalan, peta file (file ini) |
| [CLAUDE.md](CLAUDE.md) | Konteks folder & aturan main untuk Claude (termasuk larangan auto commit/push/merge) |
| [TODO.md](TODO.md) | Daftar action item lengkap dengan status, prioritas, tanggal, owner, tag |
| [HANDOFF.md](HANDOFF.md) | Posisi terakhir, langkah berikutnya, cara resume, riwayat sesi |

### `projects/` — hasil kerja (kode)

| File / Folder | Deskripsi singkat |
|---|---|
| [projects/README.md](projects/README.md) | Aturan penamaan & isi wajib tiap project; daftar project |
| [projects/001-inti-niaga-baja/README.md](projects/001-inti-niaga-baja/README.md) | Project 001: cara jalan (Docker lokal), build, deploy ke shared hosting, struktur |
| [projects/001-inti-niaga-baja/CONTENT-GUIDE.md](projects/001-inti-niaga-baja/CONTENT-GUIDE.md) | Panduan mengubah konten (JSON/Markdown) tanpa ngoding + cara menandai data asli |
| `projects/001-inti-niaga-baja/Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.env.example` | Lingkungan dev lokal (Node 24); dev server `http://localhost:8001`; **bukan** untuk produksi |
| `projects/001-inti-niaga-baja/package.json`, `package-lock.json`, `eleventy.config.js` | Dependensi terkunci (versi diverifikasi npm), skrip, dan konfigurasi Eleventy + Tailwind |
| `projects/001-inti-niaga-baja/src/_data/` | Sumber data situs (JSON). `dummy: true` = data contoh; `images.json` = katalog gambar + status hak pakai |
| `projects/001-inti-niaga-baja/src/*.njk`, `produk/`, `kategori/`, `artikel/index.njk` | Halaman publik (Tahap 3): beranda, tentang, katalog + detail produk, kategori, galeri, penawaran (cangkang), kontak, privasi, 404, daftar artikel |
| `projects/001-inti-niaga-baja/src/artikel/posts/` | 4 artikel lama dimigrasi (tanggal terbit dipertahankan; NAP lama diganti variabel; cover = ilustrasi SVG) |
| `projects/001-inti-niaga-baja/src/_includes/` | Layout (base, artikel) dan komponen (header, footer, tombol WA melayang, kartu produk/artikel, breadcrumb, CTA) |
| `projects/001-inti-niaga-baja/src/lib/` | Logika murni (disalin ke `dist/lib/` dan dipakai browser): WhatsApp, format, teks, kalkulator berat, penyimpanan Daftar Penawaran, rotasi nomor WA, validasi URL peta, filter katalog, cek area |
| `projects/001-inti-niaga-baja/src/assets/js/` | Modul halaman vanilla: `site.js` (entry), katalog, produk, penawaran, kalkulator, cek area, peta, badge, toast, event WA |
| `projects/001-inti-niaga-baja/src/assets/` | Design token + komponen CSS (`css/main.css`), sprite ikon profil baja (`icons.svg`), gambar hasil olah (`img/`) |
| `projects/001-inti-niaga-baja/scripts/` | Seeder DUMMY, validasi data, gate DUMMY go-live, olah gambar (+ OG), sampling warna logo, `assets.mjs` (CSS/JS ber-hash), `verify-htaccess.ps1` (uji `.htaccess` di Apache nyata), `lighthouse.ps1` (ukur mobile) |
| `projects/001-inti-niaga-baja/src/{sitemap.xml,robots.txt,htaccess,deploy-redirect-situs-lama}.njk` | Sitemap, robots (noindex saat pra-rilis), `.htaccess` (CSP, header, cache, redirect, HTTPS) dan berkas redirect untuk **situs lama** |
| `projects/001-inti-niaga-baja/tests/` | 76 tes: format, WhatsApp, logika (kalkulator, penyimpanan penawaran dengan data jahat, filter, area, rotasi), kontras WCAG, data & gate, dan hasil build (link, aksesibilitas, keamanan, analisis statis JS, perbaikan situs lama) |
| `projects/001-inti-niaga-baja/img-source/` | Foto sumber dari situs lama + `manifest.json` (di-ignore git; hak pakai belum jelas) |

### `notes/` — semua catatan MD detail

| File | Deskripsi singkat |
|---|---|
| [notes/README.md](notes/README.md) | Indeks folder notes |
| [notes/00-code-framework.md](notes/00-code-framework.md) | Penerapan Capture-Organize-Distill-Express + PARA di folder ini |
| [notes/WORKFLOW.md](notes/WORKFLOW.md) | Alur kerja: menerima prompt → project jalan; aturan git & dokumentasi |
| [notes/DECISIONS.md](notes/DECISIONS.md) | Log keputusan teknis/proses (format ADR ringkas) |
| [notes/CHANGELOG.md](notes/CHANGELOG.md) | Riwayat perubahan di workspace |
| [notes/GLOSSARY.md](notes/GLOSSARY.md) | Istilah (CODE, PARA, handoff, dll.) |

#### `notes/1-capture/` — **C**apture: tangkap mentah

| File | Deskripsi singkat |
|---|---|
| [INBOX.md](notes/1-capture/INBOX.md) | Kotak masuk catatan cepat yang belum diproses |
| [IDEAS.md](notes/1-capture/IDEAS.md) | Ide project/fitur/eksperimen |
| [prompts/_TEMPLATE.md](notes/1-capture/prompts/_TEMPLATE.md) | Template untuk menyimpan prompt project dari Bahri (verbatim) |
| [prompts/001-inti-niaga-baja-company-profile.md](notes/1-capture/prompts/001-inti-niaga-baja-company-profile.md) | Prompt project 001 (verbatim, versi Laravel) + keputusan Bahri yang mengubahnya jadi statis |
| [prompts/001-inti-niaga-baja-quotation-requests.md](notes/1-capture/prompts/001-inti-niaga-baja-quotation-requests.md) | Permintaan quotation A/B/C, tech stack, dan admin REST API (verbatim, 2026-10-24) + tafsir Claude |

#### `notes/2-organize/` — **O**rganize: PARA

| File | Deskripsi singkat |
|---|---|
| [projects/PROJECT-INDEX.md](notes/2-organize/projects/PROJECT-INDEX.md) | Registry project: nomor, nama, status, port, link |
| [projects/001-inti-niaga-baja.md](notes/2-organize/projects/001-inti-niaga-baja.md) | Brief project 001: tujuan, fase, scope, stack usulan, kriteria selesai |
| [projects/001-inti-niaga-baja-audit-situs-lama.md](notes/2-organize/projects/001-inti-niaga-baja-audit-situs-lama.md) | Hasil crawl situs lama: URL, produk, artikel, temuan, aset |
| [projects/001-inti-niaga-baja-rencana-tahap-1.md](notes/2-organize/projects/001-inti-niaga-baja-rencana-tahap-1.md) | Rencana Tahap 1: paket, struktur, data, URL+redirect, visual, OWASP, tes |
| [projects/001-inti-niaga-baja-roadmap-evolusi.md](notes/2-organize/projects/001-inti-niaga-baja-roadmap-evolusi.md) | **Roadmap evolusi**: restyle → backoffice Laravel+Filament (VPS) → manual → go-live dinamis; estimasi, kriteria selesai, risiko (D-016) |
| [projects/001-inti-niaga-baja-quotation.md](notes/2-organize/projects/001-inti-niaga-baja-quotation.md) | **Quotation 6 tipe** (A statis, B Laravel+Filament VPS, C PHP hemat; rinci/ringkas): harga, struktur biaya, cara memperbarui (D-017) |
| [projects/001-inti-niaga-baja-master-prompt.md](notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md) | **Master prompt untuk AI lain**: aturan, konteks, keputusan, status, sisa pekerjaan sampai live production, kriteria selesai |
| [projects/001-inti-niaga-baja-panduan-deploy.md](notes/2-organize/projects/001-inti-niaga-baja-panduan-deploy.md) | Panduan deploy shared hosting: paket rilis, backup, unggah, HTTPS, verifikasi, rollback, troubleshooting |
| [projects/001-inti-niaga-baja-checklist-migrasi.md](notes/2-organize/projects/001-inti-niaga-baja-checklist-migrasi.md) | Checklist migrasi dari situs lama: peta redirect, Search Console, Google Business Profile, pemantauan |
| [projects/001-inti-niaga-baja-checklist-go-live.md](notes/2-organize/projects/001-inti-niaga-baja-checklist-go-live.md) | Checklist go-live: data, teknis, server, OWASP 2021, kriteria selesai, fungsi bisnis, tanda tangan rilis |
| [projects/001-inti-niaga-baja-daftar-data-dummy.md](notes/2-organize/projects/001-inti-niaga-baja-daftar-data-dummy.md) | Daftar data DUMMY yang wajib diganti (dibuat otomatis oleh `check-dummy --md`) |
| [areas/personal-improvement.md](notes/2-organize/areas/personal-improvement.md) | Area: tujuan & standar pengembangan diri |
| [areas/docker-and-devops.md](notes/2-organize/areas/docker-and-devops.md) | Area: skill Docker/DevOps yang ingin diasah |
| [resources/docker-conventions.md](notes/2-organize/resources/docker-conventions.md) | Resource: konvensi Docker (draft) — struktur, port, env, healthcheck |
| [resources/quotation-toolkit.md](notes/2-organize/resources/quotation-toolkit.md) | Resource: toolkit quotation (data → MD + PDF + screenshot otomatis), kartu tarif acuan, cara pakai di project lain |
| [resources/hosting-pricing-portfolio.md](notes/2-organize/resources/hosting-pricing-portfolio.md) | Resource: perbandingan biaya hosting portfolio (statis/monolit/microservices) — Cloudflare, Hostinger, alternatif gratis (harga dicek 2026-10-25) |
| [resources/git-conventions.md](notes/2-organize/resources/git-conventions.md) | Resource: konvensi branch (`feature-001/create-login`), commit (`feat(001): …`), tag rilis per project (D-021) |
| [archive/ARCHIVE-LOG.md](notes/2-organize/archive/ARCHIVE-LOG.md) | Log item yang diarsipkan |

#### `notes/3-distill/` & `notes/4-express/`

| File | Deskripsi singkat |
|---|---|
| [3-distill/LEARNINGS.md](notes/3-distill/LEARNINGS.md) | **D**istill: pelajaran & insight yang diringkas dari tiap project |
| [3-distill/L-011-quotation-satu-sumber-data.md](notes/3-distill/L-011-quotation-satu-sumber-data.md) | Catatan pelajaran lengkap (progressive summarization): dokumen banyak varian dari satu sumber data |
| [4-express/EXPRESS-PIPELINE.md](notes/4-express/EXPRESS-PIPELINE.md) | **E**xpress: rencana output (case study, post, demo) dari tiap project |
| [4-express/001-quotation-toolkit-outline.md](notes/4-express/001-quotation-toolkit-outline.md) | Draft kerangka post E-002 "Quotation 3 jalur dari satu file data" |

### `quotation/` — penawaran harga

| File | Isi |
|---|---|
| [quotation/README.md](quotation/README.md) | Indeks 6 tipe quotation (A.1, A.2, B.1, B.2, C.1, C.2), struktur folder, cara generate |
| `quotation/QUO-INB-2026-10-001-*.md` / `.pdf` | Quotation per tipe (dihasilkan otomatis; MD punya lampiran internal) |
| `quotation/src/` | `data.mjs` (satu sumber data), `build.mjs`, `build-pdf.ps1`, `capture-screenshots.ps1` |
| `quotation/screenshots/`, `quotation/build/` | 24 screenshot halaman & fitur; HTML sumber PDF |

### `handoff/` — paket serah terima per project (`handoff/NNN-slug-<tujuan>/`)

| File | Isi |
|---|---|
| [handoff/README.md](handoff/README.md) | Indeks paket handoff + konvensi penamaan folder per project |
| [handoff/001-inti-niaga-baja-dynamic/README.md](handoff/001-inti-niaga-baja-dynamic/README.md) | Cara memulai versi **dinamis** 001 di repo baru (D-020): isi paket, langkah, struktur hasil |
| [handoff/001-inti-niaga-baja-dynamic/MASTER-PROMPT.md](handoff/001-inti-niaga-baja-dynamic/MASTER-PROMPT.md) | Instruksi awal untuk AI di repo baru: aturan, keputusan terbawa, pola arsitektur & stack yang masih terbuka (monolit → API-first → microservices), urutan kerja, kriteria selesai |
| [handoff/001-inti-niaga-baja-dynamic/DATA-MODEL.md](handoff/001-inti-niaga-baja-dynamic/DATA-MODEL.md) | Kontrak URL publik + peta JSON statis → tabel database + aturan seeder |
| [handoff/001-inti-niaga-baja-dynamic/CLAUDE.template.md](handoff/001-inti-niaga-baja-dynamic/CLAUDE.template.md) | Calon `CLAUDE.md` root repo dinamis (workspace per project, submodule, model) |
| [handoff/001-inti-niaga-baja-dynamic/PROJECT-README.template.md](handoff/001-inti-niaga-baja-dynamic/PROJECT-README.template.md) | Calon `projects/001-…/README.md` repo dinamis: peta bahan di submodule + tabel model |
| [handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1](handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1) | Salin 6 dokumen hidup ke repo dinamis + cetak perintah submodule (D-022; tanpa git, tanpa salin data) |

#### `notes/templates/`

| File | Deskripsi singkat |
|---|---|
| [project-brief.md](notes/templates/project-brief.md) | Brief ringkas satu project (tujuan, scope, stack, acceptance) |
| [project-readme.md](notes/templates/project-readme.md) | Kerangka README untuk dalam folder tiap project |
| [adr.md](notes/templates/adr.md) | Kerangka satu keputusan (konteks, opsi, keputusan, dampak) |
| [learning-note.md](notes/templates/learning-note.md) | Kerangka catatan pelajaran (progressive summarization) |

---

## Merawat peta ini

Setiap menambah/menghapus/memindah file, **update bagian Peta File di atas** di commit/perubahan yang sama.
