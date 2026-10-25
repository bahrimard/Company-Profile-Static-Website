# 001 — Inti Niaga Baja (versi dinamis)

> Project dinamis yang mereferensikan project statis **001 Inti Niaga Baja** dari repo `bahrimard/Company-Profile-Static-Website`, terpasang sebagai submodule di **`upstream/static/`** (root repo). Demo statis: https://inti-niaga-baja-demo.pages.dev.
> Satu project statis bisa punya **beberapa model dinamis** (mis. monolit dan microservices) untuk perbandingan/portfolio. Semua model memakai bahan statis yang sama dari submodule.

## Bahan statis (read-only, di submodule)

Path relatif terhadap root repo. Versi yang dipakai: `git submodule status`.

| Bahan | Lokasi |
|---|---|
| Kode situs statis lengkap (bisa dijalankan, 84 tes) | `upstream/static/projects/001-inti-niaga-baja/` |
| Data (site, kategori, produk+varian, layanan, area, galeri, testimoni, redirect, katalog gambar) | `…/001-inti-niaga-baja/src/_data/*.json` |
| Artikel | `…/001-inti-niaga-baja/src/artikel/posts/*.md` |
| CSS + design token, ikon, gambar WebP | `…/001-inti-niaga-baja/src/assets/` |
| Logika teruji (WA, berat, filter, JSON-LD, format) | `…/001-inti-niaga-baja/src/lib/` + `tests/` |
| Prompt asli (spesifikasi fungsional) | `upstream/static/notes/1-capture/prompts/001-inti-niaga-baja-company-profile.md` |
| Keputusan, roadmap, checklist, panduan deploy, daftar DUMMY | `upstream/static/notes/DECISIONS.md`, `upstream/static/notes/2-organize/projects/001-inti-niaga-baja-*.md` |
| Perbandingan harga hosting | `upstream/static/notes/2-organize/resources/hosting-pricing-portfolio.md` |

## Isi folder ini

| Lokasi | Isi |
|---|---|
| `docs/handoff/` | `MASTER-PROMPT.md` (instruksi AI, pola arsitektur, tahap kerja), `DATA-MODEL.md` (kontrak URL, peta data), `README.md` (asal paket) — dokumen hidup, direvisi di sini |
| `models/mN-<pola>/` | Satu folder per model dinamis (kode, Docker, `README.md`, `PLAN.md`, `HANDOFF.md`, `TODO.md`, `DECISIONS.md`, `CHANGELOG.md`) — dibuat saat model dimulai |

## Model dinamis

| Kode | Folder | Pola | Stack | Versi statis (sha) | Port dev | Status |
|---|---|---|---|---|---|---|
| — | — | Belum ada model. Model pertama dibuat lewat Tahap 0 MASTER-PROMPT | — | — | — | — |

Aturan:
- Kode model: `001-m1`, `001-m2`, … (tidak dipakai ulang). Branch `<jenis>-001-mN/<deskripsi>`, commit `<type>(001-mN): …` (lihat `docs/GIT-CONVENTIONS.md` di root).
- Perubahan dokumen project (folder ini di luar `models/`) dan bump submodule memakai kode `001`.
- Tiap model berdiri sendiri: `docker compose up --build` di folder modelnya; port tidak bentrok dengan model lain maupun repo statis (8001).
- Bump submodule bisa memengaruhi semua model: jalankan ulang tes/seeder tiap model yang aktif setelah bump.
