# L-011 — Quotation banyak varian dari satu sumber data

- **Tanggal:** 2026-10-24
- **Project:** 001
- **Kategori:** Proses

## Ringkasan (1–2 kalimat)
==Begitu sebuah dokumen punya lebih dari satu varian atau format, pindahkan isinya ke satu file data dan biarkan generator yang menulis semua varian== — angka, subtotal, dan teks tidak bisa lagi saling berbeda, dan mengubah harga cukup sekali.

## Catatan (progressive summarization)
_Lapis 1: tulis bebas. Lapis 2: **tebalkan** kalimat kunci. Lapis 3: ==highlight== yang paling penting._

- Quotation pertama (A.1) dibuat dengan tangan: MD ditulis, lalu HTML sumber PDF ditulis ulang dengan angka yang sama. Sudah perlu skrip `awk` hanya untuk memastikan subtotal MD benar — **tanda bahwa angka sudah terlalu banyak untuk dijaga manual**.
- Permintaan berikutnya berlipat: versi ringkas (A.2), versi admin (B.1/B.2), lalu versi PHP hemat (C.1/C.2), dan tech stack di semua tipe. Secara manual itu **12 berkas (6 MD + 6 HTML) yang angkanya harus identik**.
- Solusi: `data.mjs` memegang semua isi (halaman, fitur, harga, modul admin, hosting, syarat); `build.mjs` menghitung subtotal/rekap/include dan menulis MD + HTML; `build-pdf.ps1` mencetak PDF. ==Subtotal tidak pernah ditulis — selalu dihitung.==
- Varian = **kombinasi dua sumbu**: jalur (A/B/C → komponen apa saja yang ikut) dan tingkat detail (x.1/x.2 → cara menyajikan). Data cukup sekali; sumbu kedua hanya mengganti template.
- Bonus: generator mencetak ringkasan angka per tipe ke konsol → verifikasi cepat tanpa membuka PDF. A.1 hasil generator terbukti sama dengan versi tulisan tangan (15.885.000 → 15.000.000 / 16.400.000).
- Biaya: ± satu jam membuat generator; balik modal begitu ada varian ketiga.

## Contoh / snippet
```js
const pageTotal = (p) => sum(p.features, (f) => f[1]);
const subtotal = sum(rows, (r) => r[1]);          // rows dari fondasi + halaman + teknis (+ admin untuk B/C)
const price = subtotal - D.discount[track];
const includeTotal = price + sum(D.hosting[track].include, (r) => r[1]);
```

## Kapan dipakai lagi
- Quotation project company profile berikutnya (lihat [quotation-toolkit](../2-organize/resources/quotation-toolkit.md)).
- Dokumen lain yang punya versi klien vs internal, atau beberapa bahasa/format (proposal, SOW, laporan).

## Bisa jadi output apa (Express)?
- Post / thread: "Berhenti copy-paste angka di quotation" + potongan generator.
- Bagian case study 001 tentang sisi bisnis (EXPRESS-PIPELINE E-002).
