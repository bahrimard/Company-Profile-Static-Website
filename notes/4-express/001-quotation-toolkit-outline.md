# E-002 — Draft: "Quotation 3 jalur dari satu file data"

> **Status:** DRAFTING (kerangka). **Jenis:** blog/post (bisa dipecah jadi thread).
> **Bahan:** [L-011](../3-distill/L-011-quotation-satu-sumber-data.md), L-012…L-015 di [LEARNINGS](../3-distill/LEARNINGS.md), [quotation-toolkit](../2-organize/resources/quotation-toolkit.md).
> **Sebelum publikasi:** samarkan nama & harga klien, minta konfirmasi Bahri (publikasi = aksi keluar).

## Judul alternatif
- Berhenti copy-paste angka di quotation
- Satu file data, enam penawaran: cara gw bikin quotation website

## Kerangka

1. **Masalah** — klien UMKM butuh pilihan: website statis murah, atau bisa kelola sendiri lewat admin. Quotation manual per varian = angka saling beda, revisi melelahkan.
2. **Pendekatan** — assessment dari kode nyata (template, fitur interaktif, jumlah data) → harga per fitur, bukan tebakan per paket.
3. **Tiga jalur × dua detail**
   - A: statis (shared hosting murah) · B: admin penuh (VPS) · C: admin hemat (shared hosting PHP)
   - x.1 untuk yang mau membandingkan per fitur · x.2 untuk pengambil keputusan
4. **Satu sumber data** — `data.mjs` → generator → MD + PDF; subtotal dihitung, tidak ditulis. (Snippet dari L-011.)
5. **Screenshot fitur yang bekerja** — Edge headless + DevTools Protocol: isi filter, daftar penawaran, kalkulator dulu, baru difoto. (Gambar: daftar penawaran berisi 4 item, hasil kalkulator.)
6. **Verifikasi** — angka dari konsol generator, visual PDF dari render poppler di container.
7. **Hasil** — 6 PDF siap kirim; ganti harga = edit 1 file + 1 perintah.
8. **Pelajaran** — 3 poin dari L-011, L-014, L-015.

## Gambar yang dipakai
- `quotation/screenshots/p05-penawaran-isi.jpg`, `p06-kalkulator-hasil.jpg`, `p01-beranda-mobile.jpg`
- Satu halaman PDF A.2 (kartu ringkasan) dan B.1 (tabel modul admin)
