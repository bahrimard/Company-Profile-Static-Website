# Fase A — Audit UX (A1) + Dua Arah Visual (A2)

> Bagian dari [roadmap evolusi](001-inti-niaga-baja-roadmap-evolusi.md) (Fase A). Dibuat 2026-10-26.
> **Dasar audit:** tinjauan tangkapan layar situs saat ini (desktop 1280 px dan HP 390 px: Beranda, detail produk; `quotation/screenshots/`) + struktur halaman (Beranda ± 6.550 px tinggi desktop, 10 section). **Bukan uji pengguna.** Temuan = hipotesis yang perlu dikonfirmasi lewat pemakaian nyata (Search Console/analytics setelah live).
> **Status:** menunggu Bahri memilih arah (gerbang A2). Belum ada perubahan pada situs sebenarnya.

## 1. Temuan audit (urut prioritas)

| # | Temuan | Dampak | Prioritas | Ditangani di |
|---|---|---|---|---|
| U1 | **Beranda tidak punya pencarian.** Pencarian/filter ada di `/produk/`, padahal tugas utama pembeli = "cari hollow 40×40". | Pembeli harus klik dulu sebelum bisa mencari | Tinggi | Arah 1 (pencarian besar di hero) · Arah 2 (strip cari) |
| U2 | **Halaman produk tanpa gambar bermakna:** blok besar kosong "Foto produk menyusul". | Kesan belum jadi/kurang tepercaya; ruang terbuang | Tinggi | Keduanya (ilustrasi produk sementara; foto asli menggantikan nanti) |
| U3 | **Tabel ukuran-harga lebar:** harga dan tombol/jumlah berjauhan; sebagian kolom aksi tertutup tombol WhatsApp melayang di desktop. | Sulit memilih ukuran + jumlah; salah klik | Tinggi | Keduanya (baris per ukuran: harga + stepper + tombol dalam satu blok) |
| U4 | **Tidak ada bilah aksi tetap di HP.** Untuk membuka Penawaran/WhatsApp harus kembali ke atas; tombol WA bulat menutupi isi (kartu kategori). | Konversi turun di HP (mayoritas pengunjung toko lokal) | Tinggi | Keduanya (bar bawah: WhatsApp · Penawaran · Telepon; di produk: total + kirim) |
| U5 | **Kategori memakai ikon abstrak**, bukan bentuk produk. | Kurang cepat dikenali; kurang "toko besi" | Sedang | Keduanya (ilustrasi bentuk profil) |
| U6 | **Ringkasan penawaran tidak terlihat saat memilih ukuran** (hanya angka di header). | Pembeli tak tahu total sementara | Sedang | Arah 1 (panel ringkasan menempel di desktop) · Arah 2 (total di bawah lembar) |
| U7 | Dua tombol di detail produk membungkus teks ("Tanya produk ini via WhatsApp", "Lihat ukuran & harga") dan sama besar. | Hierarki aksi kabur | Rendah | Keduanya (satu aksi utama, satu sekunder) |
| U8 | Beranda panjang (10 section). Bukti kepercayaan (stok, SNI, kirim) jauh dari hero. | Pesan utama terkubur | Rendah | Keduanya (strip kepercayaan dekat hero) |
| U9 | Banner "Versi demo" dua baris di HP memakan layar. | Hanya pada mode demo; hilang saat launch | Info | Tidak perlu (otomatis hilang) |

Yang **sudah bagus dan dipertahankan:** kontras WCAG AA, huruf kondensed untuk judul, palet navy + oranye, tombol WhatsApp hijau yang mudah dikenali, CLS 0, Lighthouse 100×4.

## 2. Dua arah visual (mockup)

Lihat langsung: jalankan server mockup lalu buka `http://localhost:8090/` (lihat §4). Cuplikan: `mockups/index.html`.

| | **Arah 1 — Terang & Modern** | **Arah 2 — Kontras Industri** |
|---|---|---|
| Kesan | Bersih, lega, seperti toko online modern | Tegas, "berkarakter besi", seperti lembar spesifikasi |
| Warna dasar | Putih/abu muda, navy sebagai teks & tombol, oranye aksen | Navy gelap + oranye besar, blok terang untuk daftar |
| Beranda | Hero terang + kotak pencarian besar + chip kategori; kartu kategori & produk dengan gambar | Hero gelap huruf besar + ticker; strip cari; rel kategori bernomor; statistik besar |
| Detail produk | Galeri + ringkasan; ukuran sebagai baris dengan stepper; **panel penawaran menempel** (desktop) | Hero gelap + "lembar ukuran" bergaris zebra; total oranye di bawah |
| HP | Bar bawah 3 aksi; pada produk: total + kirim WA | Bar bawah 3 aksi bergaya gelap |
| Kelebihan | Paling mudah dibaca pemula, mirip pola e-commerce yang sudah dikenal | Paling berbeda dari kompetitor toko besi lokal; kuat untuk foto produk gelap/industrial |
| Risiko | Bisa terasa "generik" tanpa foto produk asli | Area gelap luas → butuh pemeriksaan kontras lebih banyak; foto terang di latar gelap perlu diolah |

**Rekomendasi gw:** **Arah 1 sebagai dasar** (pembeli awam, mayoritas di HP, alur "cari → ukuran → kirim" paling jelas), lalu pinjam 2 unsur khas Arah 2: **kategori bernomor** dan **gaya lembar ukuran** untuk tabel varian. Kalau lu ingin tampil sangat berbeda dari toko besi lain, pilih Arah 2.

## 3. Keterbatasan mockup (jujur)

- **Statis:** belum ada pencarian/penawaran yang bekerja; tujuannya menilai tampilan, bukan fungsi.
- **Ilustrasi produk = placeholder prototyping** (digambar, bukan foto). Dihasilkan skrip `mockups/build-ill.mjs` ke `mockups/shared/ill.svg`. Foto asli (T-018) menggantikannya; tanpa foto, situs tetap bisa memakai ilustrasi ini sebagai pengganti.
- **Data dummy** (nama produk, harga, jam buka, jumlah produk per kategori) — hanya contoh, tidak untuk dipublikasikan.
- Mockup memakai `style=""` inline di beberapa tempat. Situs sebenarnya memakai CSP tanpa `unsafe-inline` untuk gaya → saat implementasi semuanya jadi kelas Tailwind (tidak ada gaya inline).
- Diuji di Edge headless 1280 px dan 390 px (tanpa scroll horizontal). Belum diuji di perangkat nyata, mode gelap sistem, atau pembaca layar.

## 4. Cara menjalankan mockup

```bash
cd portfolio/company-profile/projects/001-inti-niaga-baja
docker run -d --rm --name inb-mockups -p 8090:8090 -v "$(pwd):/app:ro" -w /app node:24-bookworm-slim node mockups/serve.mjs
# buka http://localhost:8090/    (hentikan: docker stop inb-mockups)
```

Server hanya melayani folder `mockups/` dan `dist/` (read-only). Folder `mockups/` bukan bagian build produksi (tidak ada di `src/`, tidak ikut `dist/`). Screenshot ulang: `& mockups/shoot.ps1 -Out <folder> -Jobs 'nama|/mockups/d1/home.html|390|m'`.

## 5. Langkah setelah Bahri memilih (A3–A7)

1. Pindahkan token (warna, tipografi, radius, bayangan) ke `@theme` di `main.css`; cek kontras baru lewat `tests/contrast.test.mjs`.
2. Implementasi komponen: header+pencarian, kartu produk/kategori, baris ukuran + stepper, bar aksi HP, panel ringkasan.
3. Terapkan ke Beranda, Katalog, Detail Produk, Kategori, Kontak, Penawaran, Kalkulator, Artikel, Galeri; ilustrasi produk masuk pipeline aset.
4. Verifikasi ulang: 84+ tes, `.htaccess` 49/49, Lighthouse mobile (target 100), CLS < 0,1.
5. Dokumentasi + tangkapan layar sebelum/sesudah.

## 6. Hasil implementasi (A3–A7, 2026-10-26)

Arah dipilih Bahri: **Arah 1 sebagai dasar + kategori bernomor dan lembar ukuran dari Arah 2** (D-024). Sudah diterapkan ke situs sebenarnya (`projects/001-inti-niaga-baja/`).

| Temuan audit | Penanganan di situs |
|---|---|
| U1 Beranda tanpa pencarian | Kotak cari besar di hero (`/produk/?q=…`, tanpa JS) + pintasan kategori; tombol **Cari** di header (semua halaman) |
| U2 Blok foto kosong | Ilustrasi produk (WebP kecil, 7 jenis) sampai foto asli ada; foto asli tetap diprioritaskan bila tersedia |
| U3 Tabel lebar, WA melayang menutup kolom | Tombol WA melayang dihapus; tabel jadi "lembar ukuran" (ukuran kondensed, zebra, kolom aksi: stepper + Pesan + Tambah) |
| U4 Tanpa bar aksi HP | Bar tetap di HP: **WhatsApp · Penawaran (+jumlah) · Telepon** |
| U5 Kategori ikon abstrak | Kartu kategori **bernomor (01–07)** dengan ilustrasi |
| U6 Total sementara tak terlihat | **Belum**: panel ringkasan menempel di desktop ditunda (indeks produk belum memuat harga); badge jumlah item ada di header dan bar HP |
| U7 Dua tombol sama besar | Satu aksi utama (WhatsApp) + satu sekunder; harga "Mulai Rp …" menonjol di atas |
| U8 Beranda panjang | Strip keunggulan menempel di bawah hero; halaman lain tidak diubah strukturnya |

**Verifikasi (2026-10-26):** 94 tes lulus (84 lama + 10 baru: kontras token baru, pencarian header, bar aksi, ilustrasi, kategori bernomor, stepper); `.htaccess` di Apache nyata **49/49**; build 54 file; tanpa scroll horizontal di 390 px dan 1280 px. **Lighthouse mobile** (build produksi, via `http://localhost`): Performance **99–100**, Accessibility/Best Practices/SEO **100** di Beranda, Katalog, Detail Produk, Kontak, Daftar Penawaran, Kalkulator; CLS 0, TBT 0 ms, LCP 1,7–2,0 s. (Percobaan pertama memakai SVG langsung di kartu → katalog Perf 93 / TBT 290 ms; diperbaiki dengan merasterisasi ilustrasi ke WebP.)

**Tangkapan layar:** sebelum/sesudah di `notes/2-organize/projects/assets/001-restyle/` (`sebelum-*` dan `sesudah-*`).

| Sebelum | Sesudah |
|---|---|
| ![](assets/001-restyle/sebelum-beranda-desktop.jpg) | ![](assets/001-restyle/sesudah-beranda-desktop.png) |
| ![](assets/001-restyle/sebelum-produk-desktop.jpg) | ![](assets/001-restyle/sesudah-produk-desktop.png) |
| ![](assets/001-restyle/sebelum-beranda-hp.jpg) | ![](assets/001-restyle/sesudah-beranda-hp.png) |

**Cara membangkitkan ulang ilustrasi:** `docker run … node mockups/build-ill.mjs` (sprite sumber `mockups/shared/ill.svg`), lalu `docker compose run --rm app npm run illustrations` (WebP ber-hash di `src/assets/ill/` + `src/_data/illustrations.json`).

**Belum / catatan jujur:** ilustrasi = placeholder (bukan foto); belum diuji di perangkat nyata, pembaca layar, atau mode gelap sistem; panel ringkasan penawaran desktop (U6) ditunda; pengukuran Lighthouse di domain HTTPS asli tetap menunggu go-live.
