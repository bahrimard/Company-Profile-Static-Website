# Brief Project 001 — Inti Niaga Baja (Company Profile + Katalog, Statis)

- **Nomor / slug:** 001 / `inti-niaga-baja`
- **Status:** Tahap 1–6 selesai (rencana, setup/data/aset, halaman publik, JS interaktif, SEO + `.htaccess` + redirect, dokumen deploy/migrasi/go-live); **menunggu data asli, domain final, dan foto dari Bahri** untuk go-live
- **Tujuan penggunaan:** **MVP untuk penawaran ke calon klien** (demo; data DUMMY dipakai apa adanya, publikasi nyata nanti setelah gate go-live)
- **Dibuat:** 2026-10-19  **Target selesai:** belum ditetapkan
- **Prompt asli:** [../../1-capture/prompts/001-inti-niaga-baja-company-profile.md](../../1-capture/prompts/001-inti-niaga-baja-company-profile.md)
- **Audit situs lama:** [001-inti-niaga-baja-audit-situs-lama.md](001-inti-niaga-baja-audit-situs-lama.md)
- **Roadmap lanjutan (restyle → backoffice → manual):** [001-inti-niaga-baja-roadmap-evolusi.md](001-inti-niaga-baja-roadmap-evolusi.md) (D-016)
- **Quotation (6 tipe: A statis, B Laravel+Filament, C PHP hemat):** [001-inti-niaga-baja-quotation.md](001-inti-niaga-baja-quotation.md) (D-017); admin REST API diajukan di D-018
- **Rencana Tahap 1:** [001-inti-niaga-baja-rencana-tahap-1.md](001-inti-niaga-baja-rencana-tahap-1.md)
- **Kode:** [../../../projects/001-inti-niaga-baja/](../../../projects/001-inti-niaga-baja/)
- **Port:** 8001 (dev server lokal via Docker). Produksi: shared hosting statis, tanpa Docker.

## Tujuan
Mengganti situs lama `niagabajacipacung.com` dengan website company profile + katalog produk **statis** untuk PT. Inti Niaga Baja, yang cepat di HP/koneksi lambat, terpercaya, dan mengarahkan semua order ke WhatsApp. Sekaligus latihan: audit & migrasi situs, SEO lokal, aksesibilitas, performa, keamanan tingkat web statis.

## Fase
| Fase | Isi | Status |
|---|---|---|
| **1** | Website statis (HTML/CSS/JS), build lokal, upload ke shared hosting | Aktif (rencana) |
| **2** | Restyle → Laravel + Filament di VPS (prompt asli, admin, cache Redis/file, dashboard klik WA) → manual → go-live dinamis | Arah disetujui (D-016); [roadmap](001-inti-niaga-baja-roadmap-evolusi.md); tiap fase menunggu "gas" Bahri; go-live statis lebih dulu |

## Scope fase 1
**Termasuk:** 10 halaman publik (beranda, tentang, produk + detail, daftar penawaran, galeri, artikel, kontak, floating WA, 404) + Kebijakan Privasi; katalog dari file data; pencarian/filter di sisi klien; pesan WhatsApp otomatis; Daftar Penawaran (localStorage); redirect 301 dari URL lama; SEO + SEO lokal + structured data; security headers via `.htaccess`; tes otomatis; panduan deploy shared hosting.

**Tidak termasuk (fase 1):** admin/CMS, database, Redis, Docker, import Excel/CSV (ditunda atas permintaan Bahri), klik-WA tracking di server, form kirim email, newsletter, checkout, akun, komentar, multi-bahasa.

## Keputusan Bahri setelah rencana Tahap 1 (2026-10-19)
Stack disetujui; konsep visual disetujui; domain final **berbeda** (placeholder dev `niagabajacisoka.local`); foto AI tidak dipakai sebagai foto produk; **kalkulator berat besi masuk fase 1**; unduh aset lama diizinkan; project ikut repo workspace; checklist Fase 2 (dinamis) menyusul dari Bahri; **Docker dipakai untuk dev lokal** (produksi shared hosting, upload file). Detail: D-006…D-010.

## Stack (terverifikasi di Tahap 2)
| Lapisan | Pilihan | Alasan |
|---|---|---|
| Generator | Eleventy (11ty) | Template + data JSON/Markdown → HTML statis; hosting tanpa Node |
| CSS | Tailwind CSS (CLI, build lokal) | Design token warna; hasil 1 file CSS kecil |
| JS | Vanilla JS modul kecil (tanpa framework) | Bundle kecil, CSP ketat tanpa `unsafe-eval` |
| Gambar | `sharp` saat build → WebP + srcset | Ringan, buang EXIF |
| Font | Self-host (OFL) | Cepat, tanpa pihak ketiga |
| Hosting | Shared hosting Apache/LiteSpeed (`.htaccess`) | Keputusan Bahri; situs lama di Hostinger |
| Dev lokal | Docker (node:24-bookworm-slim) | Bersih, tanpa Node di laptop |

Versi terpasang (lockfile): Eleventy 3.1.7 (MIT), Tailwind 4.3.0 (MIT; dipin, D-009), sharp 0.35.5 (Apache-2.0), markdown-it 15.0.3, sanitize-html 2.18.1, Fontsource Inter 5.3.0 & Barlow Condensed 5.3.0 (OFL). `npm audit` = 0 temuan.

Detail, lisensi, dan alasan: lihat rencana Tahap 1.

## Data
Semua data usaha dari prompt (tertanda DUMMY) disimpan di `src/_data/*.json` dengan flag `dummy: true`. Satu-satunya data **ASLI**: WhatsApp `6287782521990` (tampil 0877-8252-1990).

## Kriteria selesai (diadaptasi untuk statis)
- Lighthouse mobile (Beranda, Katalog, Detail Produk): Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 95 — diukur pada hasil build yang disajikan lokal, lalu diulang di hosting.
- LCP < 2,5 s, CLS < 0,1 (lab); INP dipantau lewat TBT + data lapangan setelah go-live.
- Semua URL lama yang terdata → 301 satu lompatan ke halaman relevan; tak ada rantai.
- Tidak ada masalah di daftar PERBAIKI yang muncul lagi.
- Semua tes lulus; tidak ada paket/layanan berbayar.
- Go-live gate: build "launch" **gagal** selama masih ada data DUMMY.

## Risiko / pertanyaan terbuka
- Domain final (asumsi sama dengan situs lama).
- Foto AI (Gemini) dipakai atau tidak.
- File logo asli (vektor) belum ada; sementara logo teks.
- Nama/spesifikasi produk riil belum ada → DUMMY / "perlu verifikasi".

## Catatan Distill & Express
- Pelajaran yang diharapkan: audit & migrasi situs, redirect 301 di shared hosting, kontras WCAG pada warna brand, pipeline gambar statis.
- Output yang direncanakan: case study "redesign + migrasi situs UMKM", sebelum/sesudah Lighthouse.
- Tambahan 2026-10-24: pelajaran quotation L-011…L-016 di LEARNINGS; output E-001…E-003 di EXPRESS-PIPELINE (case study, toolkit quotation, galeri screenshot).
