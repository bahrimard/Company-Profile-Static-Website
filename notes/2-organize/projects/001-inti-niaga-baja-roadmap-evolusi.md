# Roadmap Evolusi — Inti Niaga Baja (Restyle → Backoffice → Manual)

> **Apa ini:** peta jalan setelah MVP statis (Tahap 1–6) — dari tampilan baru, panel admin, sampai buku panduan operator.
> **Bukan** pengganti `TODO.md` (itu untuk item kerja harian). Dokumen ini menjaga **urutan, ruang lingkup, dan kriteria selesai** tiap fase. Centang kotak saat selesai.
> **Dibuat:** 2026-10-20 · **Status:** DISETUJUI arahnya, **belum ada fase yang dikerjakan** (menunggu "gas" dari Bahri per fase).
> **Keputusan terkait:** D-007 (statis dulu), D-016 (arah backoffice) di [DECISIONS](../../DECISIONS.md). Kebutuhan asli backoffice (baseline): [prompt asli](../../1-capture/prompts/001-inti-niaga-baja-company-profile.md).

## 0. Keputusan yang sudah terkunci (2026-10-20)

| # | Keputusan | Sumber |
|---|---|---|
| K1 | Backoffice = **Laravel + Filament** (bukan WordPress) | Bahri: "setuju" |
| K2 | Urutan = **restyle dulu**, baru admin | Bahri |
| K3 | Hosting dinamis = **VPS** (jadi SSH/Composer/cron/Redis/Docker mungkin tersedia) | Bahri |
| K4 | **Go-live statis dulu** (MVP, shared hosting); backoffice menyusul | Bahri |
| K5 | Hanya alat **gratis/open source**; tidak ada plugin berbayar | Aturan proyek |
| K6 | Tidak ada commit/push/merge tanpa konfirmasi; pesan commit tanpa Co-Authored-By | Aturan Bahri |

> Konsekuensi K1: ACF Pro, WooCommerce add-on, dan sejenisnya tidak dipakai. Alasan menolak WordPress: katalog varian + update harga massal + activity log + CSP ketat + Lighthouse 100 semuanya harus dibuat custom di WP juga, sementara permukaan serangan dan perawatannya lebih besar.

## 1. Gambaran urutan & estimasi

Satuan: **sesi kerja** = satu blok panjang setara Tahap 3/4/5 (termasuk tes + verifikasi). Bukan jam; waktu nyata bergantung kecepatan review dan data dari Bahri.

| Jalur | Isi | Estimasi | Bergantung pada |
|---|---|---|---|
| **J0** | Go-live statis (MVP) | di luar estimasi ini | Bahri: data asli, domain, foto, logo |
| **A** | Restyle modern & user-friendly | 2–3 sesi | Pilihan arah visual; foto asli (ideal) |
| **B** | Backoffice Laravel + Filament | 8–10 sesi | Fase A selesai (aset/CSS dipakai ulang); akses VPS |
| **C** | Manual operator + referensi | 1–2 sesi | Fase B jalan |
| **D** | Go-live dinamis + migrasi | 1 sesi + waktu tunggu | B, C, data asli, VPS |

**Total A–C: ± 11–15 sesi** (optimis 10, terburuk ± 20 bila hosting rewel atau restyle bolak-balik). J0 boleh jalan **paralel** kapan pun data asli siap.

```
J0 Go-live statis ────────────────────────────►  (kapan Bahri siap)
A Restyle ─► B Backoffice ─► C Manual ─► D Go-live dinamis
```

## 2. Fase A — Restyle (modern, user-friendly, tema toko besi)

**Tujuan:** tampilan lebih modern dan mudah dipakai orang awam/kontraktor di HP, tanpa menurunkan skor (Lighthouse mobile 100×4, WCAG AA, CSP tanpa `unsafe-*`).

**Arah awal (untuk dikonfirmasi lewat mockup):** "modern industrial" — lebih terang dan lega, foto produk jadi bintang, navigasi kategori jelas, bilah aksi menempel di bawah layar HP (WhatsApp · Penawaran · Telepon), halaman produk dengan bar pesan yang menempel, token warna brand navy + oranye dipertahankan.

- [x] **A1. Audit UX** halaman sekarang — selesai 2026-10-26: [fase-a-audit-ux](001-inti-niaga-baja-fase-a-audit-ux.md) (9 temuan, berbasis tinjauan tangkapan layar, bukan uji pengguna)
- [x] **A2. Dua arah visual** — mockup selesai 2026-10-26 (`projects/001-inti-niaga-baja/mockups/`, buka `http://localhost:8090/`); **Bahri memilih Arah 1 + kategori bernomor & lembar ukuran (Arah 2)** (T-039, D-024)
- [x] **A3. Token & komponen** baru di `main.css` (`@theme`): tipografi, spasi, kartu, tombol, badge stok, tabel varian — selesai 2026-10-26
- [x] **A4. Terapkan ke halaman:** beranda, katalog, detail produk, kategori, kontak, penawaran, kalkulator, artikel, galeri — selesai 2026-10-26 (D-024)
- [x] **A5. Bilah aksi HP** + order bar produk (tetap tanpa JS berat; `inb:wa-click` tetap bekerja) — selesai 2026-10-26 (bar aksi HP, stepper jumlah; panel ringkasan menempel di desktop ditunda: butuh harga di indeks produk)
- [x] **A6. Verifikasi ulang:** 84+ tes, kontras WCAG baru, `verify-htaccess` 49/49, Lighthouse mobile ≥ 95 (target 100), CLS < 0,1 — selesai 2026-10-26: 94 tes, Apache 49/49, Lighthouse mobile 99–100/100/100/100
- [x] **A7. Dokumentasi:** README/CONTENT-GUIDE, catatan keputusan, tangkapan layar sebelum/sesudah (bahan Express) — selesai 2026-10-26 (lihat fase-a-audit-ux §6)

**Kriteria selesai A:** Bahri menyetujui tampilan di HP & desktop; skor tidak turun; tidak ada regresi tes; tidak ada font/aset pihak ketiga baru.
**Catatan:** tampilan modern sangat bergantung foto asli produk (hollow, baja profil, pipa, besi beton belum punya foto) → tanpa foto, hasilnya memakai ilustrasi/ikon sebagai pengganti.

## 3. Fase B — Backoffice (Laravel + Filament)

**Tujuan:** pemilik/staf bisa kelola seluruh konten tanpa menyentuh kode. Persyaratan rinci mengikuti prompt asli (disimpan verbatim di notes/1-capture). Di bawah ini pembagian kerja.

**Prinsip:** Laravel LTS terkini dan Filament versi stabil — **versi dipastikan lewat registry/dokumentasi resmi saat mulai** (jangan menebak). Semua paket gratis. Dev lokal tetap Docker; produksi VPS.

- [ ] **B1. Fondasi:** project Laravel di `projects/` (nomor & port baru di PROJECT-INDEX), Docker (PHP-FPM + web server + MySQL 8 + Redis opsional), Filament terpasang, env/secret aman, CI lokal (tes)
- [ ] **B2. Model data & migrasi:** kategori, produk, varian (ukuran/harga/stok/satuan), gambar, artikel, layanan, area layanan, galeri, testimoni, halaman statis, redirect, pengaturan situs; **seeder dari JSON statis** yang sudah ada
- [ ] **B3. Panel admin inti:** resource CRUD + validasi, upload banyak foto (re-encode WebP, buang EXIF), rich text aman (HTML Purifier), urutan/unggulan, status tayang/draf
- [ ] **B4. Alat produktivitas:** import/export Excel/CSV (validasi + pelolosan CSV-injection, pratinjau sebelum simpan), **update harga massal dengan konfirmasi**, duplikat produk
- [ ] **B5. Keamanan & akses:** peran Super Admin/Editor + policy, login dibatasi laju, kebijakan sandi, **2FA hanya bila tersedia gratis di versi yang dipakai (verifikasi dulu)**, activity log, pemetaan OWASP 2021
- [ ] **B6. Situs publik dinamis:** porting tampilan Fase A ke Blade; cache (Redis bila ada di VPS; fallback file), SEO dinamis (JSON-LD, sitemap, robots, OG), redirect dari tabel, header keamanan/CSP tetap ketat
- [ ] **B7. Statistik klik WhatsApp** (yang tak mungkin di statis): endpoint ringan + dashboard; privasi (tanpa data pribadi) tercatat di Kebijakan Privasi
- [ ] **B8. Operasional:** backup terjadwal (+ uji pulih), antrean/cron, log, pemantauan error, panduan deploy VPS
- [ ] **B9. Tes & verifikasi:** tes fitur/policy/import, uji penetrasi ringan (OWASP checklist), Lighthouse publik ≥ 95, `composer audit` bersih, pemeriksaan lisensi

**Kriteria selesai B:** semua CRUD dari admin tercermin di situs publik; import/export & harga massal teruji; peran terbukti membatasi akses; backup bisa dipulihkan; skor publik tetap tinggi; seluruh paket gratis.

## 4. Fase C — Manual operator

**Tujuan:** orang non-teknis bisa mengoperasikan backoffice sendiri. Bahasa Indonesia, langkah demi langkah, bertangkapan layar.

- [ ] **C1. Kerangka:** login & keamanan akun · ubah harga/stok · tambah produk & varian · unggah foto · import/export Excel · artikel · banner/halaman · pengaturan (WA, alamat, peta, SEO) · redirect · kelola pengguna · backup & pulih · pemecahan masalah umum
- [ ] **C2. Isi + tangkapan layar** dari instance nyata (data contoh)
- [ ] **C3. Referensi:** hanya tautan resmi yang **dicek benar-benar ada saat menulis** (dokumentasi Filament, Laravel, Google Search Central, OWASP, MDN bila relevan) — tidak ada URL karangan
- [ ] **C4. Uji coba dengan orang awam** (Bahri/staf mengikuti manual tanpa bantuan) → perbaiki bagian membingungkan
- [ ] **C5. Versi cetak/PDF** bila diminta

**Kriteria selesai C:** satu tugas utama (ubah harga, tambah produk, publikasi artikel) berhasil dilakukan orang baru hanya dengan manual.

## 5. Fase D — Go-live dinamis & migrasi

- [ ] **D1.** Provisioning VPS (OS, firewall, TLS, PHP/web server, MySQL, cron) — **aksi luar → konfirmasi Bahri tiap langkah**
- [ ] **D2.** Deploy, impor data asli (bukan DUMMY), uji asap + `verify-live`
- [ ] **D3.** Alihkan domain dari situs statis ke VPS tanpa memutus URL (redirect/canonical tetap)
- [ ] **D4.** Pantau 4 minggu (Search Console, galat, backup berjalan)
- [ ] **D5.** Distill/Express: studi kasus "dari statis ke backoffice"

Gerbang go-live dinamis mewarisi [checklist go-live](001-inti-niaga-baja-checklist-go-live.md): tidak ada data DUMMY, domain final, foto/logo, kebijakan privasi ditinjau.

## 6. Input yang dibutuhkan dari Bahri

| Kebutuhan | Dipakai di | Default bila belum ada |
|---|---|---|
| Pilihan arah visual (A2) | A | Gw ajukan 2 mockup, lu pilih |
| Foto produk milik sendiri / hak pakai | A, J0 | Ilustrasi/ikon pengganti |
| Logo vektor | A, J0 | Logo teks sementara |
| Spek VPS (OS, RAM, akses SSH, Docker/Composer?) | B, D | Asumsi Ubuntu LTS + Docker/Composer |
| Domain final | J0, D | Placeholder `niagabajacisoka.local` |
| Siapa pengguna backoffice + perannya | B5, C | 1 Super Admin + 1 Editor |
| Data asli (produk, harga, area, testimoni) | J0, D | DUMMY (demo) |

## 7. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Foto asli tak tersedia | Hasil restyle kurang menarik | Ilustrasi/ikon; tunda finalisasi visual |
| Spek VPS terbatas | Redis/queue tak bisa | Fallback cache file + queue DB (sudah di spesifikasi asli) |
| Fitur Filament yang diasumsikan ternyata berbayar/belum ada (mis. 2FA) | Ruang lingkup B5 berubah | Verifikasi di dokumentasi resmi sebelum menjanjikan |
| Restyle bolak-balik | Fase A molor | Gerbang persetujuan di A2, lalu sekali implementasi |
| Data/URL berubah saat pindah statis → dinamis | Kehilangan SEO | Pertahankan struktur URL + redirect tabel |
| Scope creep (checkout, akun pelanggan, multi-bahasa) | B membengkak | Tetap di daftar "Tidak termasuk" brief; tambah hanya lewat keputusan baru |

## 8. Pertanyaan terbuka

1. Siapa yang akan mengoperasikan backoffice (satu orang atau tim)? → menentukan peran dan isi manual. *Default: 1 Super Admin + 1 Editor.*
2. Perlu klien kecil mengelola **stok** (angka) atau cukup status "tersedia/habis"? *Default: status + angka opsional.*
3. Backoffice di subdomain/path terpisah (mis. `/admin`) atau domain berbeda? *Default: `/admin` pada domain yang sama dengan pembatasan IP opsional.*
4. VPS dikelola sendiri oleh Bahri atau perlu skrip provisioning? *Default: skrip + dokumen langkah manual.*

## 9. Cara memakai dokumen ini

- Mulai fase hanya setelah Bahri bilang "gas" untuk fase tersebut.
- Setiap sesi: centang item, tulis ringkasan di `HANDOFF.md` dan `notes/CHANGELOG.md`, catat keputusan baru di `DECISIONS.md`.
- Ubah estimasi di §1 bila realitas berbeda; jangan diam-diam.
- Item kerja kecil sehari-hari tetap di `TODO.md` (tidak diubah oleh dokumen ini).
