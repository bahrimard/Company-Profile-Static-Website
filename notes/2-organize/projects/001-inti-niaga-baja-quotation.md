# 001 — Quotation Inti Niaga Baja

> **Apa ini:** catatan Organize (PARA → Projects) untuk penawaran harga project 001. Berkas penawarannya sendiri ada di [`quotation/`](../../../quotation/README.md).
> **Dibuat:** 2026-10-24 (sesi #1k) · **Status:** DONE, menunggu review Bahri (T-036) · **Keputusan:** D-017, D-018 (PROPOSED)
> **Capture:** [permintaan verbatim](../../1-capture/prompts/001-inti-niaga-baja-quotation-requests.md)

## Ringkasan

Enam tipe penawaran = **3 jalur** (A statis, B Laravel + Filament di VPS, C PHP hemat di shared hosting) × **2 tingkat detail** (x.1 rinci per fitur + screenshot, x.2 ringkas subtotal per halaman). Semua dihasilkan dari **satu file data** `quotation/src/data.mjs`.

| Tipe | Jalur | Server | Exclude hosting | Include hosting th-1 | Perpanjangan | Halaman PDF |
|---|---|---|---:|---:|---:|---:|
| A.1 / A.2 | Statis (yang sudah jadi) | Shared hosting tanpa PHP/DB | 15.000.000 | 16.400.000 | 1.200.000/th | 15 / 6 |
| B.1 / B.2 | + Panel admin Laravel + Filament | VPS 2 vCPU/4 GB | 33.000.000 | 38.500.000 | 5.000.000/th | 18 / 8 |
| C.1 / C.2 | + Panel admin PHP ringan | Shared hosting PHP + MySQL | 25.000.000 | 26.800.000 | 1.500.000/th | 17 / 8 |

## Struktur biaya (dasar semua tipe)

| Komponen | Isi | Subtotal |
|---|---|---:|
| Fondasi F1–F4 | Analisis & audit, desain UI, komponen global, setup & optimasi gambar | 3.000.000 |
| Halaman P1–P12 | 12 template → 49 halaman; harga per fitur di tiap halaman | 9.635.000 |
| Teknis T1–T6 | SEO, redirect situs lama, keamanan/CSP, QA, dokumentasi, deploy | 3.250.000 |
| **Subtotal A** | diskon 885.000 → **15.000.000** | 15.885.000 |
| + B: backend D1–D2, admin M1–M11, ops X1–X4 | 4.500.000 + 11.900.000 + 3.500.000 | diskon 2.785.000 → **33.000.000** |
| + C: backend D1–D2, admin M1–M10, ops X1–X4 | 3.000.000 + 7.200.000 + 2.350.000 | diskon 3.435.000 → **25.000.000** |

Beda C dari B (yang dijelaskan ke klien di "Tidak Termasuk" C): tanpa import `.xlsx` (CSV saja), tanpa drag & drop urutan, tanpa duplikat produk, tanpa rotasi multi-nomor WA, tanpa kelola redirect dari admin, tanpa Redis; tampilan admin lebih sederhana.

## Sumber assessment

- Kode project: `projects/001-inti-niaga-baja/src` (12 template `.njk`, 11 skrip halaman, 9 modul `lib/`, 28 produk/79 varian, 7 kategori, 4 artikel).
- Ruang lingkup admin B: prompt asli `<admin_cms>` + [roadmap evolusi](001-inti-niaga-baja-roadmap-evolusi.md) Fase B. C = versi ringkasnya.
- Screenshot: 24 gambar dari dev server lokal (`http://localhost:8001`), versi demo dengan data DUMMY (banner "Versi demo" sengaja terlihat).

## Cara memperbarui

1. Ubah `quotation/src/data.mjs` (harga, fitur, tech stack, hosting, syarat).
2. `powershell -File quotation/src/build-pdf.ps1` → MD + HTML + 6 PDF.
3. Bila tampilan situs berubah: jalankan dev server lalu `powershell -File quotation/src/capture-screenshots.ps1`.
Detail teknis & cara pakai ulang di project lain: [quotation-toolkit](../resources/quotation-toolkit.md).

## Yang masih terbuka

- [ ] Bahri review angka & pilih tipe yang dikirim (T-036).
- [ ] Isi kontak pengirim (`meta.from.contact` di `data.mjs`).
- [ ] Cek harga hosting/VPS terkini di provider; sesuaikan `hosting.*`.
- [ ] Bila arsitektur admin berubah ke REST API (D-018), Tipe B (dan mungkin C) perlu direvisi: tech stack, modul, harga.
- [ ] Hapus lampiran internal di MD sebelum MD dikirim ke klien (PDF sudah bersih).
