# Checklist Go-Live — Inti Niaga Baja (website statis)

> **Cara pakai:** salin ke catatan rilis, centang satu per satu **dengan bukti** (perintah + hasil, atau tangkapan layar). Satu butir gagal = **tahan rilis**.
> **Dipetakan ke:** OWASP Top 10 **edisi 2021** dan kriteria selesai di prompt project (lihat [master prompt](001-inti-niaga-baja-master-prompt.md)).
> **Terkait:** [panduan deploy](001-inti-niaga-baja-panduan-deploy.md) · [checklist migrasi](001-inti-niaga-baja-checklist-migrasi.md) · [daftar data DUMMY](001-inti-niaga-baja-daftar-data-dummy.md).

## A. Gerbang data (konten asli)

- [ ] **Data usaha asli** diisi di `src/_data/site.json`: alamat lengkap, koordinat, telepon, email, jam operasional, Facebook, Instagram — **identik** dengan Google Business Profile.
- [ ] **Katalog asli**: nama, ukuran, berat, harga (atau `null`), stok, `priceUpdatedAt` untuk semua produk/varian; `dummy` = `false` (produk **dan** varian).
- [ ] **Syarat pengiriman & area** (`serviceAreas.json`) sesuai kenyataan; klaim "gratis ongkir", "same-day" benar-benar bisa dipenuhi.
- [ ] **Keunggulan, profil, visi/misi** sesuai fakta; klaim **SNI** diverifikasi per produk.
- [ ] **Testimoni:** hanya pelanggan nyata yang memberi izin, atau bagian testimoni dihapus. Tidak ada nama fiktif.
- [ ] **Foto produk milik sendiri** (atau hak pakai jelas) menggantikan foto `review`; tanpa logo/merek pihak lain; foto toko di-crop/blur (nomor lama, plat kendaraan, wajah).
- [ ] **Logo asli** (vektor/PNG transparan) terpasang; warna brand terverifikasi.
- [ ] **URL embed Google Maps** valid (`map.embedUrl`), peta muncul setelah tombol ditekan.
- [ ] **Kebijakan Privasi** ditinjau (draf umum; UU PDP).
- [ ] `npm run check:dummy` → **0 entri, 0 gambar `review`, 0 `needsReview`**.

## B. Gerbang teknis (di laptop)

- [ ] `.env`: `SITE_URL=https://<domain-final>` (bukan `.local/.test/localhost`).
- [ ] `docker compose run --rm app npm run validate` → OK.
- [ ] `docker compose run --rm app npm test` → semua lulus.
- [ ] `docker compose run --rm app npm audit` → 0 temuan.
- [ ] `package-release.ps1 -Mode launch -SiteUrl https://<domain-final>` → paket jadi (gate lolos).
- [ ] `scripts/verify-htaccess.ps1` → semua lolos (Apache nyata, dua mode).
- [ ] `scripts/lighthouse.ps1` → mobile ≥ target (lihat bagian E).
- [ ] Sha256 zip dicatat; zip rilis disimpan (untuk rollback).

## C. Gerbang server (setelah unggah)

- [ ] Backup situs lama selesai (zip + DB).
- [ ] SSL valid; `https://<domain>/` 200; `http://` → 301 satu lompatan → `https://<domain>/`; `www` → kanonik.
- [ ] `verify-live.ps1 -Domain <domain> -OldDomain niagabajacipacung.com` → **semua lolos**.
- [ ] `.htaccess` aktif (header keamanan terlihat di `curl.exe -I https://<domain>/`).
- [ ] Tidak ada `_deploy/`, `.env`, `node_modules/`, `src/`, zip, atau folder `administrator/` di server baru.
- [ ] Redirect situs lama terpasang dan lolos (15 aturan + 410).
- [ ] Cache CDN/penyedia dibersihkan setelah rilis.

## D. Keamanan — dipetakan ke OWASP Top 10:2021

| Kategori | Cek | Bukti | ☐ |
|---|---|---|---|
| **A01** Broken Access Control | Tidak ada panel admin; `/administrator/` 410; `/.htaccess`, `/.git/config`, `/.env`, `/_deploy/…` 403/404; listing direktori mati | `verify-live.ps1` | ☐ |
| **A02** Cryptographic Failures | HTTPS dipaksa, HSTS ≥ 1 tahun, `upgrade-insecure-requests`; sertifikat ≥ 14 hari berlaku | `verify-live.ps1` | ☐ |
| **A03** Injection / XSS | Tes XSS lulus (localStorage jahat, input area, ringkasan artikel, JSON-LD aman); analisis statis JS: tanpa `innerHTML/eval/document.write`; parameter URL berdaftar-putih; URL peta wajib `https://www.google.com/maps/embed` persis | `npm test` | ☐ |
| **A04** Insecure Design | Gate DUMMY lolos; harga contoh tidak masuk `offers` JSON-LD; `noindex` hanya di pra-rilis | `check:dummy`, tes JSON-LD | ☐ |
| **A05** Security Misconfiguration | CSP `default-src 'self'; script-src 'self'; style-src 'self'…` tanpa `unsafe-*`; `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP; 404 kustom tanpa jalur server | `verify-live.ps1` | ☐ |
| **A06** Vulnerable Components | `npm audit` = 0; lockfile ter-commit; **tanpa dependensi runtime** di server | `npm audit` | ☐ |
| **A07** Auth Failures | Tidak ada autentikasi di situs. **Akun hosting/registrar/GSC/GBP memakai 2FA** | manual | ☐ |
| **A08** Integrity Failures | Tanpa CDN/skrip pihak ketiga; hanya iframe Google Maps (setelah klik); aset ber-hash | tes "sumber luar" | ☐ |
| **A09** Logging & Monitoring | Search Console aktif (404, CWV); log akses hosting tersedia; pantau uptime | manual | ☐ |
| **A10** SSRF | Tidak ada server/aplikasi | N/A | — |

Padanan tes keamanan prompt asli: XSS ✔ · SQL injection ➜ N/A (tanpa DB; parameter URL berdaftar-putih) · akses Editor/Super Admin ➜ N/A · upload berbahaya ➜ N/A (tanpa upload; `.php` diblokir) · rate limit login ➜ N/A · normalisasi WA ✔ · redirect tak bisa ke domain luar ✔ (tujuan = `SITE_URL` + path tetap).

## E. Kriteria selesai (diukur di **domain HTTPS asli**)

| Kriteria | Target | Hasil lab terakhir (build produksi lokal, 6 halaman) | Hasil di domain asli ☐ |
|---|---|---|---|
| Lighthouse mobile — Performance | ≥ 90 | 100 | |
| Accessibility | ≥ 90 | 100 | |
| Best Practices | ≥ 90 | 100 | |
| SEO | ≥ 95 | 100 | |
| LCP | < 2,5 s | 1,6–1,9 s | |
| CLS | < 0,1 | 0 | |
| INP | < 200 ms | lab: TBT 0 ms (proxy); **ukur lapangan** di Search Console setelah 28 hari | |
| Redirect URL lama | semua 301 satu lompatan, tanpa rantai | lulus (Apache nyata) | |
| Perbaikan situs lama | tidak ada yang muncul lagi | dijaga tes otomatis | |
| Tes | semua lulus | 84 lulus | |
| Biaya | tanpa paket/layanan berbayar | terpenuhi | |

Ukur di domain asli: **PageSpeed Insights** (`https://pagespeed.web.dev/`) untuk Beranda, `/produk/`, satu detail produk (mobile). Tempelkan skor di kolom kanan.

## F. SEO lokal

- [ ] Title beranda memuat lokasi secara alami: "Inti Niaga Baja – Toko Besi & Baja Ringan di Cisoka, Tangerang".
- [ ] NAP sama persis di footer, halaman Kontak, JSON-LD (HardwareStore), dan Google Business Profile.
- [ ] `sitemap.xml` terkirim di Search Console; tidak ada halaman per-daerah (doorway).
- [ ] Rich Results Test (Google) untuk beranda (LocalBusiness) dan satu produk (Product) tanpa kesalahan.
- [ ] Pratinjau WhatsApp (OG) muncul untuk beranda dan produk.

## G. Fungsi bisnis

- [ ] Tombol WhatsApp (header, hero, produk, melayang, kontak) → membuka chat ke **0877-8252-1990** dengan pesan terisi benar.
- [ ] Daftar Penawaran: tambah beberapa item → kirim → pesan bernomor rapi; batas 30 item/panjang pesan berfungsi; "Salin pesan lengkap" berfungsi.
- [ ] Kalkulator berat: contoh D13 × 12 m × 10 batang = 125,13 kg.
- [ ] Cek area pengiriman: Cikande = dalam area; daerah lain → teks "Hubungi kami untuk cek ketersediaan".
- [ ] Harga kosong tampil "Hubungi kami untuk harga terbaik"; harga berisi tampil tanggal pembaruan.
- [ ] Cetak/simpan PDF Daftar Penawaran memuat identitas usaha.

## H. Operasional pasca-rilis

- [ ] Prosedur ubah harga/produk dipahami ([panduan deploy §9](001-inti-niaga-baja-panduan-deploy.md)).
- [ ] Jadwal backup manual zip + lokasi penyimpanan ditetapkan (min. 2 lokasi).
- [ ] Bahri tahu cara rollback.
- [ ] **Commit/push** hasil akhir ke repo (hanya setelah Bahri mengonfirmasi; tanpa `img-source/`; putuskan soal `src/assets/img` bila repo publik).
- [ ] `HANDOFF.md`, `TODO.md`, `CHANGELOG.md` diperbarui; project ditandai selesai di `PROJECT-INDEX`.

## Tanda tangan rilis

| Peran | Nama | Tanggal | Catatan |
|---|---|---|---|
| Pemilik (Bahri) | | | |
| Pelaksana teknis | | | |
