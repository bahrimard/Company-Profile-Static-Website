# Checklist Migrasi — dari niagabajacipacung.com ke situs baru

> **Tujuan:** pindah tanpa kehilangan peringkat Google dan tanpa tautan lama yang mati. Domain situs baru **berbeda** dari situs lama (D-008), sehingga semua alihan memakai **301 lintas domain** yang dipasang di **situs lama** (D-014).
> **Dasar data:** `audit` situs lama ([audit](001-inti-niaga-baja-audit-situs-lama.md)) dan `src/_data/redirects.json` (15 aturan + 1 "gone").
> **Aturan:** centang hanya setelah dilakukan dan diverifikasi. Aksi di server/DNS/Google dilakukan oleh Bahri (atau atas konfirmasinya).

## Fakta penting dari audit situs lama

| Temuan | Konsekuensi |
|---|---|
| 10 URL inti ditemukan (beranda, about, booking, gallery, blog, 4 artikel, contact) + variasi `?page=`/`?blog_page=` | Semuanya dipetakan (tabel di bawah) |
| `/index.html` dan `/blog.html` = 404 di situs lama | Tidak dibuatkan redirect |
| `/administrator/login.php` terbuka untuk publik | Hapus seluruh folder; aturan 410 di `.htaccess` lama |
| Error PHP menampilkan jalur server pada artikel tak ada | Hilang otomatis setelah file PHP dihapus |
| Data kontak lama (Pandeglang, WA 0811-8888-6089, telp 0253 5055 009, rekening BCA) berbeda dari data baru | **Jangan** dipakai ulang; perbarui Google Business Profile |
| Tidak ada `robots.txt`/`sitemap.xml` di situs lama | Dibuat di situs baru |

## Peta URL lama → baru (semua 301, satu lompatan)

| URL lama (di domain lama) | Tujuan (domain baru) |
|---|---|
| `/index.php` | `/` |
| `/?page=1`, `/?page=2`, `/?page=3` | `/produk/` |
| `/?blog_page=1`, `/?blog_page=2` | `/artikel/` |
| `/about.php` | `/tentang-kami/` |
| `/booking.php` | `/daftar-penawaran/` |
| `/gallery.php` (+ `?page=n`) | `/galeri/` |
| `/blog.php` | `/artikel/` |
| `/blog-single.php?id_artikel=10` | `/artikel/pusat-distributor-besi-baja-material-konstruksi-banten/` |
| `/blog-single.php?id_artikel=7` | `/artikel/toko-besi-baja-solusi-material-konstruksi-masa-kini/` |
| `/blog-single.php?id_artikel=8` | `/artikel/pengadaan-besi-baja-konstruksi-pengertian-manfaat-keunggulan/` |
| `/blog-single.php?id_artikel=9` | `/artikel/apa-itu-baja-ringan-pengertian-dan-keunggulannya/` |
| `/contact.php` | `/kontak/` |
| `/administrator/*` | **410 Gone** |
| id artikel lain / URL tak dikenal | dibiarkan 404 (tanpa "tangkap-semua") |

## Fase 1 — Persiapan (T-14 s.d. T-1 hari sebelum go-live)

- [ ] Domain final ditetapkan; DNS ke hosting; SSL aktif (lihat [panduan deploy](001-inti-niaga-baja-panduan-deploy.md)).
- [ ] `SITE_URL` diisi domain final; `package-release.ps1 -Mode launch` **lolos** (gate: nol DUMMY).
- [ ] Gladi di subdomain uji dengan paket **demo**; `verify-live.ps1 -Mode demo` lolos.
- [ ] **Backup situs lama**: zip seluruh `public_html` + ekspor database (bila ada) → simpan di 2 lokasi.
- [ ] Catat baseline: jumlah halaman terindeks di Google (`site:niagabajacipacung.com`), posisi untuk "toko besi Cisoka", "baja ringan Tangerang", dan data trafik bila ada.
- [ ] Kumpulkan akses: panel hosting situs lama dan baru, Google Search Console, Google Business Profile, registrar domain.
- [ ] Beri tahu pihak yang menautkan situs lama (profil sosmed, WhatsApp Business, kartu nama/brosur) bahwa alamat akan berubah.

## Fase 2 — Hari go-live

- [ ] (Pilihan) Umumkan jendela perawatan singkat di WhatsApp/sosmed.
- [ ] Unggah paket launch ke hosting baru; ekstrak; `verify-live.ps1 -SkipOld` lolos.
- [ ] **Situs lama:** hapus file PHP lama dan folder `administrator/`; simpan `…-htaccess-situs-lama.txt` sebagai `.htaccess` di `public_html` situs lama.
- [ ] `verify-live.ps1 -Domain <baru> -OldDomain niagabajacipacung.com` lolos penuh (semua 301 tepat, 410 untuk `/administrator/`).
- [ ] Uji manual 5 URL lama dari HP (mis. artikel id 7, `/about.php`, `/booking.php`, `/gallery.php`, `/?page=2`) → mendarat di halaman baru yang relevan, satu lompatan.
- [ ] Uji tautan WhatsApp dari beranda dan satu halaman produk di HP.

## Fase 3 — Mesin pencari (hari go-live s.d. +7 hari)

- [ ] **Google Search Console**: tambahkan properti **domain baru** (verifikasi DNS/HTML); kirim `https://<domain>/sitemap.xml`; "Inspeksi URL" untuk beranda, `/produk/`, satu detail produk, satu artikel → "Minta pengindeksan".
- [ ] Properti **situs lama** (bila ada di GSC): gunakan fitur *Perubahan Alamat* (Change of Address) ke domain baru **setelah** redirect 301 aktif — memerlukan kedua properti terverifikasi.
- [ ] **Google Business Profile**: perbarui nama, alamat, telepon, jam, kategori ("Toko Besi"/"Toko Bahan Bangunan"), URL situs, dan foto; pastikan **NAP identik** dengan `site.json`/footer/JSON-LD (alamat lama di Pandeglang masih mungkin terindeks).
- [ ] Perbarui tautan di profil sosmed (Facebook, Instagram), bio WhatsApp Business, dan direktori bisnis lain.
- [ ] Verifikasi pratinjau berbagi: kirim URL beranda dan satu produk ke diri sendiri di WhatsApp.

## Fase 4 — Pemantauan (+1 s.d. +4 minggu)

- [ ] Search Console → Laporan **Halaman**: jumlah terindeks naik; periksa "Tidak ditemukan (404)" dan "Dialihkan" — URL lama yang penting dan belum dipetakan? Tambahkan ke `redirects.json`, bangun ulang, perbarui `.htaccess` situs lama.
- [ ] Search Console → **Core Web Vitals** (data lapangan; INP) dan **Kegunaan seluler**.
- [ ] Bandingkan posisi kata kunci dengan baseline; wajar ada fluktuasi 2–4 minggu.
- [ ] Setelah ≥ 4 minggu stabil: biarkan redirect situs lama **minimal 12 bulan** (jangan dihapus lebih awal); nonaktifkan database/akun lama yang tidak dipakai; hapus akun admin lama.
- [ ] Catat hasil di `HANDOFF.md`/`CHANGELOG.md`; pindahkan brief ke `archive/` (PARA) bila project dinyatakan selesai; tulis pelajaran (Distill).

## Rencana mundur (rollback)

| Masalah | Tindakan |
|---|---|
| Situs baru bermasalah berat | Ekstrak paket rilis sebelumnya ke hosting baru; **jangan** menghapus redirect (bila sudah terindeks) kecuali situs baru mati total |
| Redirect salah arah | Perbaiki `redirects.json` → build → pasang ulang `.htaccess` situs lama (cukup satu berkas) |
| Situs lama harus dipulihkan | Ekstrak backup zip `public_html` lama + impor database; hapus `.htaccess` redirect sementara |
