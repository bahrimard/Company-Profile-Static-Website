# Quotation — Inti Niaga Baja (project 001)

Penawaran harga website PT. Inti Niaga Baja dalam **5 jalur × 2 tingkat detail** (S termurah → E terlengkap). **Semua file dihasilkan dari satu sumber data** (`src/data.mjs`), jadi angka di MD, HTML, dan PDF selalu sama.

| Tipe | Isi | Server | Harga (exclude / include hosting th-1) | File |
|---|---|---|---|---|
| **S.1** | **Starter (termurah)** — statis ringkas, 16 halaman, katalog 10 produk, order WA — rincian lengkap | Shared hosting (tanpa PHP/DB) | Rp 7.500.000 / Rp 8.900.000 | [MD](QUO-INB-2026-10-001-S1.md) · `QUO-INB-2026-10-001-S1.pdf` |
| **S.2** | Starter — ringkasan per halaman | Shared hosting | Rp 7.500.000 / Rp 8.900.000 | [MD](QUO-INB-2026-10-001-S2.md) · `QUO-INB-2026-10-001-S2.pdf` |
| **E.1** | **Enterprise (terlengkap)** — Tipe B + toko online (checkout + payment gateway Midtrans) + digital marketing + SMO 3 bulan — rincian lengkap | VPS | Rp 70.000.000 / Rp 76.100.000 | [MD](QUO-INB-2026-10-001-E1.md) · `QUO-INB-2026-10-001-E1.pdf` |
| **E.2** | Enterprise — ringkasan | VPS | Rp 70.000.000 / Rp 76.100.000 | [MD](QUO-INB-2026-10-001-E2.md) · `QUO-INB-2026-10-001-E2.pdf` |
| **A.1** | Website statis — rincian per halaman & per fitur + screenshot | Shared hosting (tanpa PHP/DB) | Rp 15.000.000 / Rp 16.400.000 | [MD](QUO-INB-2026-10-001-A1.md) · `QUO-INB-2026-10-001-A1.pdf` |
| **A.2** | Website statis — ringkasan halaman & fitur, subtotal per halaman | Shared hosting | Rp 15.000.000 / Rp 16.400.000 | [MD](QUO-INB-2026-10-001-A2.md) · `QUO-INB-2026-10-001-A2.pdf` |
| **B.1** | Website + panel admin Laravel + Filament — rincian lengkap | VPS | Rp 33.000.000 / Rp 38.500.000 | [MD](QUO-INB-2026-10-001-B1.md) · `QUO-INB-2026-10-001-B1.pdf` |
| **B.2** | Website + panel admin Laravel + Filament — ringkasan | VPS | Rp 33.000.000 / Rp 38.500.000 | [MD](QUO-INB-2026-10-001-B2.md) · `QUO-INB-2026-10-001-B2.pdf` |
| **C.1** | Website + panel admin PHP ringan (hemat) — rincian lengkap | Shared hosting PHP + MySQL | Rp 25.000.000 / Rp 26.800.000 | [MD](QUO-INB-2026-10-001-C1.md) · `QUO-INB-2026-10-001-C1.pdf` |
| **C.2** | Website + panel admin PHP ringan (hemat) — ringkasan | Shared hosting PHP + MySQL | Rp 25.000.000 / Rp 26.800.000 | [MD](QUO-INB-2026-10-001-C2.md) · `QUO-INB-2026-10-001-C2.pdf` |

Semua tipe memuat: tech stack, halaman & fitur, rekap, opsi include/exclude hosting, layanan tambahan, pengecualian, syarat & ketentuan. File MD punya **lampiran internal** di bagian bawah (tidak ada di PDF) — hapus sebelum MD dikirim ke klien.

## Struktur

| Path | Fungsi |
|---|---|
| `src/data.mjs` | **Satu-satunya tempat mengubah harga/isi** (halaman, fitur, modul admin, tech stack, hosting, syarat) |
| `src/build.mjs` | Generator: data → `*.md` (folder ini) + `build/*.html` (sumber PDF) |
| `src/build-pdf.ps1` | Jalankan generator (Node di Docker) lalu cetak PDF semua tipe via Edge headless. Opsi `-Only A1,B2` |
| `src/capture-screenshots.ps1` | Ambil ulang 24 screenshot dari dev server lokal (Edge headless + DevTools Protocol; mengisi daftar penawaran, kalkulator, cek area otomatis) |
| `screenshots/` | Screenshot halaman & fitur (dipakai semua tipe) |
| `build/` | HTML hasil generate (jangan diedit manual) |

## Cara pakai

```bash
# 1) (opsional) ambil ulang screenshot — dev server harus jalan
docker compose -f projects/001-inti-niaga-baja/docker-compose.yml up -d
powershell -File quotation/src/capture-screenshots.ps1

# 2) ubah quotation/src/data.mjs, lalu generate MD + HTML + PDF
powershell -File quotation/src/build-pdf.ps1
```

Syarat: Docker Desktop berjalan (Node tidak dipasang di host) dan Microsoft Edge terpasang.
