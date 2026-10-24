# Resource: Toolkit Quotation (data → MD + PDF + screenshot)

> **PARA → Resources:** referensi yang bisa dipakai ulang di project company profile mana pun. Pertama dipakai di project 001 (2026-10-24). Ide pemakaian ulang: IDEAS I-002.
> Implementasi acuan: [`quotation/src/`](../../../quotation/README.md).

## Kenapa begini

- **Satu sumber data** (`data.mjs`) → semua tipe & format. Angka di MD, HTML, dan PDF tidak mungkin beda; ganti harga cukup di satu tempat (D-017).
- **Tanpa install apa pun di host:** generator jalan di Node lewat Docker, PDF dicetak Edge headless (bawaan Windows), screenshot lewat Edge + DevTools Protocol dari PowerShell.
- **Dua tingkat detail** dari data yang sama: x.1 untuk pembeli teknis/yang mau membandingkan, x.2 untuk pengambil keputusan.

## Komponen

| File | Fungsi | Diubah per project? |
|---|---|---|
| `src/data.mjs` | Meta, tipe, intro, tech stack, fondasi, halaman + fitur + screenshot, teknis, modul admin, diskon, hosting, add-on, pengecualian, syarat | **Ya, hampir semuanya** |
| `src/build.mjs` | Template HTML/CSS A4 + Markdown; subtotal & rekap dihitung otomatis | Jarang (warna/tata letak) |
| `src/build-pdf.ps1` | Docker Node → generator, lalu Edge `--print-to-pdf` per HTML (`-Only A1,B2`) | Tidak |
| `src/capture-screenshots.ps1` | Edge headless + CDP: viewport desktop/mobile, potong per elemen (fitur), isi state interaktif sebelum difoto | **Ya: daftar URL, selector, aksi** |

## Memakai di project baru (checklist)

1. Salin `quotation/src/` ke folder quotation project baru; kosongkan `screenshots/`.
2. Jalankan situs lokal, sesuaikan daftar `Go`/`Shot`/`ShotEl` di `capture-screenshots.ps1` (URL & selector halaman baru), jalankan.
3. Isi `data.mjs`: assessment halaman → fitur → harga (pakai kartu tarif di bawah sebagai titik awal), lalu tipe yang relevan.
4. `build-pdf.ps1`, lalu periksa visual (lihat "Verifikasi").
5. Catat di `2-organize/projects/NNN-…-quotation.md` + LEARNINGS bila ada pelajaran baru.

## Kartu tarif acuan (dari 001, Rp — sesuaikan per klien)

| Komponen | Kisaran |
|---|---|
| Layout halaman sederhana (tentang, galeri, privasi, 404) | 150.000 – 450.000 |
| Layout halaman utama / template katalog / detail | 300.000 – 500.000 |
| Section konten statis (testimoni, layanan, kategori) | 75.000 – 150.000 |
| Fitur interaktif JS (filter real-time, cek area, kalkulator) | 300.000 – 700.000 |
| Integrasi WA berformat (pesan otomatis per item/daftar) | 100.000 – 300.000 |
| Input data produk | 20.000 / produk |
| Migrasi artikel lama | 75.000 / artikel |
| Fondasi (analisis, desain system, komponen global, setup) | ± 3.000.000 |
| Teknis (SEO, redirect, keamanan, QA, dokumentasi, deploy) | ± 3.250.000 |
| Modul admin Laravel + Filament | 400.000 – 2.000.000 / modul |
| Modul admin PHP ringan | 500.000 – 1.500.000 / modul |

## Verifikasi hasil

- Angka: `build.mjs` mencetak subtotal/harga/include per tipe ke konsol — cocokkan dengan ekspektasi.
- Visual PDF: render ke JPEG di container sekali pakai lalu gabung jadi satu lembar:
  ```bash
  MSYS_NO_PATHCONV=1 docker run --rm -v "<folder-pdf>:/w" alpine:3.20 sh -c "apk add -q poppler-utils imagemagick imagemagick-jpeg && cd /w && pdftoppm -r 30 -jpeg file.pdf p && magick p-*.jpg +append sheet.jpg"
  ```
  Cari: judul yatim di bawah halaman, halaman setengah kosong, gambar terpotong.

## Jebakan yang sudah ketemu

- Edge menulis log ke stderr → di PowerShell 5.1 dengan `$ErrorActionPreference='Stop'` dianggap error; longgarkan khusus panggilan Edge (L-013).
- Preview PDF di panel browser bisa menampilkan versi cache lama — verifikasi dari file, bukan dari preview.
- Potongan elemen yang tingginya dicadangkan (CLS) bisa tidak memuat panel hasil; potong elemen induknya (`div:has(...)`).
- Image Docker yang belum ada (mis. `node:24-bookworm-slim` berdasarkan tag) ditarik ulang dan bisa lama; jalankan di background atau pakai image yang sudah ada.
