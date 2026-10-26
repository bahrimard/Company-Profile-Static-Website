# TODO — Action Items

> Satu sumber kebenaran untuk semua action item. Update setiap ada perubahan status.
> Terakhir diperbarui: 2026-10-25

## Legenda atribut

| Atribut | Nilai / Format |
|---|---|
| **ID** | `T-NNN`, berurutan, tidak dipakai ulang |
| **Status** | `TODO` · `DOING` · `BLOCKED` · `WAITING` (nunggu Bahri) · `DONE` · `DROPPED` |
| **Prioritas** | `P0` kritis · `P1` tinggi · `P2` normal · `P3` rendah |
| **Dibuat / Due / Selesai** | `YYYY-MM-DD` (`-` jika belum ada) |
| **Owner** | `Bahri` · `Claude` · `Bersama` |
| **Area / Project** | Kategori PARA atau nomor project (mis. `001`) |
| **Tag** | bebas, mis. `docker`, `docs`, `setup` |
| **Catatan** | konteks singkat / link ke file terkait |

Aturan: butuh konfirmasi Bahri untuk apa pun yang menyentuh git (commit/push/merge) → tandai `WAITING`.

---

## 🔥 Aktif / Menunggu

| ID | Judul | Status | Prio | Dibuat | Due | Owner | Area/Project | Tag | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| T-033 | **Review dokumen & alat Tahap 6** (panduan deploy, checklist migrasi, checklist go-live, daftar DUMMY, `package-release.ps1`, `verify-live.ps1`) | WAITING | P0 | 2026-10-20 | - | Bahri | 001 | review | `notes/2-organize/projects/001-inti-niaga-baja-*.md` |
| T-034 | **Isi data asli** (lihat daftar DUMMY: 54 entri, 21 foto `review`, 6 catatan) | WAITING | P0 | 2026-10-20 | - | Bahri | 001 | go-live, data | Blocker utama go-live; bisa dikerjakan bertahap bersama Claude |
| T-037 | Repo dinamis `Company-Profile-Dynamic-Website`: dibuat & di-clone, bootstrap `85088f5` ter-push; restrukturisasi per project + submodule `upstream/static` (D-022) (branch `chore-ws/static-submodule`, commit/merge/push disetujui Bahri) | DONE | P1 | 2026-10-25 | 2026-10-25 | Bersama | 001 | dinamis, repo | Lihat `handoff/001-inti-niaga-baja-dynamic/README.md` |
| T-038 | Pilih pola arsitektur versi dinamis (1 monolit server-rendered / 2 API-first modular monolith + frontend terpisah / 3 microservices) lalu stack per lapisan | WAITING | P1 | 2026-10-25 | - | Bahri | 001 | dinamis, arsitektur | MASTER-PROMPT §5.1; dijawab di repo baru. Bila bukan Laravel, quotation B/C perlu revisi |
| T-040 | **Review restyle di browser** (Beranda, Katalog, Detail Produk, HP + desktop) dan beri koreksi; putuskan panel ringkasan penawaran desktop (U6) + foto asli menggantikan ilustrasi | WAITING | P1 | 2026-10-26 | - | Bahri | 001 | restyle, review | Buka `http://localhost:8001` (dev) · hasil & sebelum/sesudah: `notes/2-organize/projects/001-inti-niaga-baja-fase-a-audit-ux.md` §6 · D-024 |
| T-039 | **Pilih arah visual restyle** (Fase A2): Arah 1 Terang & Modern / Arah 2 Kontras Industri / campuran | DONE | P1 | 2026-10-26 | - | Bahri | 001 | restyle | Dipilih 2026-10-26 (Arah 1 + kategori bernomor & lembar ukuran Arah 2); diterapkan. Mockup di `projects/001-inti-niaga-baja/mockups/` (server `:8090`); rekomendasi gw Arah 1 + kategori bernomor & lembar ukuran dari Arah 2. Lihat `notes/2-organize/projects/001-inti-niaga-baja-fase-a-audit-ux.md` |
| T-035 | Putuskan commit/push pekerjaan yang belum di-commit (paket handoff, riset harga hosting) | WAITING | P1 | 2026-10-20 | - | Bahri | 001 | git | Sesi #1c–#1k sudah ter-push (`fe02893`); `src/assets/img` ikut ter-commit (repo publik? cek D-010) |
| T-036 | Review 6 tipe quotation project 001 (A.1/A.2 statis, B.1/B.2 Laravel+Filament VPS, C.1/C.2 PHP shared hosting): angka, kontak pengirim, harga hosting/VPS terkini; pilih tipe yang dikirim ke klien | WAITING | P1 | 2026-10-24 | - | Bahri | 001 | sales | 26 Okt: ditambah tipe **S (Starter Rp 7,5 jt)** dan **E (toko online + payment gateway + digital marketing + SMO, Rp 70 jt)** → total 10 file. Lihat `quotation/README.md`; ubah `quotation/src/data.mjs` lalu `powershell -File quotation/src/build-pdf.ps1` |
| T-031 | Setelah domain final ada (T-011): build `build:launch` dengan `SITE_URL` asli, pasang `dist/_deploy/htaccess-situs-lama.txt` sebagai `.htaccess` di situs LAMA | WAITING | P1 | 2026-10-20 | - | Bahri | 001 | redirect, go-live | Redirect URL lama (D-014); jangan upload folder `_deploy/` ke situs baru |
| T-032 | Setelah live di HTTPS: jalankan Lighthouse/PageSpeed pada domain asli + daftarkan sitemap di Google Search Console + perbarui Google Business Profile | WAITING | P2 | 2026-10-20 | - | Bahri | 001 | seo, go-live | Hasil lab sudah ≥ target; nilai Best Practices sempurna hanya terukur di HTTPS asli |
| T-029 | Isi `site.json → map.embedUrl` (URL embed Google Maps) agar peta klik-muat aktif | WAITING | P3 | 2026-10-20 | - | Bahri | 001 | content | Sementara halaman Kontak hanya menampilkan tautan "Buka di Google Maps" |
| T-026 | Tinjau teks Kebijakan Privasi (draf umum) — idealnya oleh pihak yang paham UU PDP | WAITING | P2 | 2026-10-20 | - | Bahri | 001 | legal | `src/kebijakan-privasi.njk`; akan berubah bila Fase 2 menyimpan data |
| T-027 | Crop/blur foto toko (papan nama dengan nomor lama, plat truk) sebelum dipakai publik | WAITING | P2 | 2026-10-20 | - | Bahri | 001 | assets | Lihat `gallery.json` → `needsReview` |
| T-011 | Tentukan domain final (≠ niagabajacipacung.com; dev: `niagabajacisoka.local`) | WAITING | P1 | 2026-10-19 | - | Bahri | 001 | domain, redirect | Perlu untuk canonical/sitemap/redirect lintas domain (Tahap 5) |
| T-013 | Sediakan logo vektor/PNG transparan (logo JPEG lama sudah dipakai sementara) | WAITING | P2 | 2026-10-19 | - | Bahri | 001 | logo | Sumber saat ini JPEG 1254px berlatar putih |
| T-018 | Sediakan foto produk milik sendiri (khususnya hollow, baja profil, pipa, besi beton) / konfirmasi hak pakai foto lama | WAITING | P1 | 2026-10-19 | - | Bahri | 001 | assets, legal | 25 gambar berstatus `review`; `images.json` |
| T-020 | Berikan checklist lanjutan untuk Fase 2 (web dinamis) | WAITING | P3 | 2026-10-19 | - | Bahri | 001 | phase2 | Setelah MVP statis dipresentasikan |
| T-003 | Review struktur scaffolding ini & beri koreksi | WAITING | P2 | 2026-10-19 | - | Bahri | setup | review | Lihat [README.md](README.md) |

## 📥 Backlog

| ID | Judul | Status | Prio | Dibuat | Due | Owner | Area/Project | Tag | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| T-005 | Finalisasi konvensi Docker (port, base image, healthcheck) setelah lihat prompt #1 | TODO | P2 | 2026-10-19 | - | Claude | docker | docker, conventions | Draft di `notes/2-organize/resources/docker-conventions.md` |
| T-007 | Buat template project berbasis Docker (starter) | TODO | P3 | 2026-10-19 | - | Claude | docker | template | Project 001 tidak memakai Docker; tunggu project berbasis Docker berikutnya |
| T-015 | Fase 2 (Laravel+Filament) — hanya jika diminta | TODO | P3 | 2026-10-19 | - | Bahri | 001 | phase2 | Parkir. Prompt asli tersimpan verbatim |

## ✅ Selesai

| ID | Judul | Status | Prio | Dibuat | Selesai | Owner | Area/Project | Tag | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| T-024 | Project 001 Tahap 6: panduan deploy, checklist migrasi & go-live, daftar DUMMY, alat rilis | DONE | P1 | 2026-10-19 | 2026-10-20 | Claude | 001 | docs | 4 dokumen + `package-release.ps1` + `verify-live.ps1` (diuji); gladi go-live pada data bersih lolos. D-015 |
| T-030 | Review hasil Tahap 5 & lampu hijau Tahap 6 | DONE | P0 | 2026-10-20 | 2026-10-20 | Bahri | 001 | review | "Lanjut Tahap 6" |
| T-023 | Project 001 Tahap 5: SEO + SEO lokal, `.htaccess` (CSP/header/cache/redirect), aset ber-hash, optimasi | DONE | P1 | 2026-10-19 | 2026-10-20 | Claude | 001 | build | 84 tes, 49/49 cek Apache nyata, Lighthouse mobile ≥ target. Lihat HANDOFF, D-013, D-014 |
| T-028 | Review hasil Tahap 4 & lampu hijau Tahap 5 | DONE | P0 | 2026-10-20 | 2026-10-20 | Bahri | 001 | review | "Lanjut Tahap 5" (redirect pakai placeholder dulu) |
| T-022 | Project 001 Tahap 4: katalog filter/cari, Daftar Penawaran, kalkulator berat, cek area, peta klik-muat | DONE | P1 | 2026-10-19 | 2026-10-20 | Claude | 001 | build | 76 tes lulus; diuji di browser. Lihat HANDOFF & D-012 |
| T-025 | Review hasil Tahap 3 & lampu hijau Tahap 4 | DONE | P0 | 2026-10-20 | 2026-10-20 | Bahri | 001 | review | "Lanjut Tahap 4" |
| T-021 | Project 001 Tahap 3: template & halaman publik | DONE | P1 | 2026-10-19 | 2026-10-20 | Claude | 001 | build | 48 halaman, 55 tes lulus, `npm audit` 0. Lihat HANDOFF |
| T-017 | Review hasil Tahap 2 & lampu hijau Tahap 3 | DONE | P0 | 2026-10-19 | 2026-10-20 | Bahri | 001 | review | "Lanjut Tahap 3" |
| T-019 | Putuskan gambar utama artikel | DONE | P2 | 2026-10-19 | 2026-10-20 | Bahri | 001 | content | "Ikutin usulan lu" → ilustrasi SVG (D-011) |
| T-010 | Setujui rencana Tahap 1 project 001 + jawab pertanyaan | DONE | P0 | 2026-10-19 | 2026-10-19 | Bahri | 001 | plan | Disetujui dengan perubahan (Docker dev lokal, domain beda, kalkulator masuk fase 1) |
| T-012 | Izin unduh aset lama & keputusan foto AI | DONE | P1 | 2026-10-19 | 2026-10-19 | Bahri | 001 | assets | "gasss"; foto AI tidak dipakai sebagai foto produk |
| T-014 | Project 001 Tahap 2: setup Docker lokal, data DUMMY, olah aset | DONE | P1 | 2026-10-19 | 2026-10-19 | Claude | 001 | build | 33 tes lulus, `npm audit` 0, dev server 200. Lihat HANDOFF |
| T-002 | Berikan prompt project #1 | DONE | P1 | 2026-10-19 | 2026-10-19 | Bahri | 001 | prompt | Diterima, di-assess, disimpan verbatim di `notes/1-capture/prompts/001-*.md` |
| T-016 | Tahap 1 project 001: crawl situs lama + rencana | DONE | P1 | 2026-10-19 | 2026-10-19 | Claude | 001 | audit, plan | Audit & rencana di `notes/2-organize/projects/001-*` |
| T-009 | Push pertama ke `origin/main` | DONE | P2 | 2026-10-19 | 2026-10-19 | Claude | setup | git | Disetujui Bahri. Remote sudah berisi 4 commit (README template); di-rebase, konflik README → pakai versi workspace. Tanpa force. PAT via env sementara (D-005) |
| T-008 | Commit pertama (scaffolding) | DONE | P2 | 2026-10-19 | 2026-10-19 | Claude | setup | git | Disetujui Bahri (daftar file + pesan). Identitas git lokal diset; tanpa trailer Co-Authored-By atas permintaan Bahri |
| T-004 | `git init` + pasang remote `origin` | DONE | P2 | 2026-10-19 | 2026-10-19 | Claude | setup | git | Atas arahan Bahri. Branch `main`, remote GitHub; tanpa commit/push. Lihat D-005 |
| T-006 | Buat `.gitignore` root | DONE | P3 | 2026-10-19 | 2026-10-19 | Claude | setup | git | `.env*` (kecuali `.env.example`) ter-ignore, sudah dicek |
| T-001 | Scaffolding folder `company-profile` + semua MD (CLAUDE, README, TODO, HANDOFF, notes CODE/PARA) | DONE | P1 | 2026-10-19 | 2026-10-19 | Claude | setup | setup, docs | Di-commit di T-008 |

---

## Template baris baru

```
| T-NNN | Judul | TODO | P2 | YYYY-MM-DD | - | Claude/Bahri | area-atau-NNN | tag | catatan |
```
