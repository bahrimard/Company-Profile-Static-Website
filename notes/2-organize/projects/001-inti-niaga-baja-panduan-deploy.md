# Panduan Deploy — Inti Niaga Baja ke Shared Hosting

> **Berlaku untuk:** website statis project 001 (hasil `dist/`), shared hosting berbasis Apache/LiteSpeed (situs lama berjalan di Hostinger). **Tanpa** Node, PHP, database, atau Docker di server — hanya file.
> **Status dokumen:** Tahap 6 (2026-10-20). Nama menu panel hosting (hPanel/cPanel) **tidak bisa diverifikasi dari repo** dan bisa berbeda; langkahnya ditulis sebagai tujuan ("aktifkan SSL", "ekstrak zip"), bukan klik demi klik. Skrip di bawah **sudah diuji** (lihat bagian "Apa yang sudah diuji").
> **Aturan:** setiap aksi yang mengubah server/DNS/repo dilakukan **oleh Bahri atau atas konfirmasinya**. Tidak ada commit/push otomatis.

## 0. Gambaran

```
laptop Bahri (Docker)                         hosting
┌──────────────────────────────┐        ┌───────────────────────────┐
│ edit data (JSON/Markdown)    │        │ public_html/              │
│ npm test + check:dummy       │  zip   │   index.html  .htaccess   │
│ package-release.ps1 ─────────┼───────►│   assets/ produk/ ...     │
│  (build + zip + sha256)      │ upload │ (hanya file statis)       │
└──────────────────────────────┘        └───────────────────────────┘
   verify-live.ps1  ◄──── memeriksa domain asli (HTTP, header, redirect)
```

## 1. Prasyarat

| Hal | Keterangan |
|---|---|
| Domain final | Sudah dibeli dan **DNS mengarah ke hosting** (A/CNAME sesuai petunjuk penyedia). Tanpa ini `SITE_URL` tidak bisa ditetapkan. |
| SSL | Sertifikat (mis. Let's Encrypt gratis dari panel hosting) **aktif dan valid sebelum** rilis produksi diunggah — `.htaccess` mode produksi memaksa HTTPS dan mengirim HSTS. |
| Akses file | File Manager panel hosting **atau** SFTP/FTP. Pastikan "tampilkan file tersembunyi" aktif (butuh untuk `.htaccess`). |
| Laptop | Docker Desktop berjalan; PowerShell. `.env` project berisi `SITE_URL=https://<domain-final>`. |
| Data siap | `npm run check:dummy` nol; lihat [checklist go-live](001-inti-niaga-baja-checklist-go-live.md). |

## 2. Dua mode rilis

| | `-Mode demo` | `-Mode launch` |
|---|---|---|
| Untuk | demo ke klien / gladi bersih | produksi publik |
| Data contoh (DUMMY) | boleh | **ditolak** oleh gate |
| Mesin pencari | `noindex` (meta + header + robots Disallow) | `index` + sitemap |
| HTTPS | tidak dipaksa | dipaksa + HSTS + `upgrade-insecure-requests` |
| Banner | "Versi demo", harga/testimoni berlabel contoh | tanpa banner |

Paket **demo** boleh diunggah ke subdomain/folder uji (mis. `demo.domain`), **jangan** ke domain produksi.

## 3. Langkah A — Buat paket rilis (di laptop)

```powershell
cd portfolio\company-profile\projects\001-inti-niaga-baja
# gladi / demo:
powershell -File scripts\package-release.ps1 -Mode demo
# produksi (gagal otomatis bila masih ada DUMMY, gambar 'review', atau SITE_URL placeholder):
powershell -File scripts\package-release.ps1 -Mode launch -SiteUrl https://domain-final.co.id
```

Hasil di `releases/` (tidak di-commit): `inb-<mode>-<waktu>.zip`, `.sha256`, dan `…-htaccess-situs-lama.txt`.
Skrip memeriksa isi zip: `.htaccess` dan `index.html` ada, folder `_deploy/` **tidak** ikut, dan nama entri memakai `/` (zip bawaan .NET memakai `\` sehingga pengekstrak Linux hosting bisa membuat file bernama `artikel\index.html`; skrip ini membuat entri satu per satu untuk menghindarinya).

## 4. Langkah B — Backup sebelum menyentuh server

1. Unduh **seluruh isi `public_html` lama** (zip dari File Manager) dan, bila situs lama punya database, ekspor database-nya. Simpan di laptop **dan** satu lokasi lain (mis. penyimpanan cloud pribadi). Beri tanggal pada nama berkas.
2. Jangan menyimpan zip backup di dalam `public_html` (siapa pun bisa mengunduhnya). Bila terpaksa, hapus segera setelah dipindah.
3. Simpan paket rilis sebelumnya (`releases/*.zip`) — itulah rollback Anda.

## 5. Langkah C — Unggah dan ekstrak

1. Unggah **zip** (bukan ribuan file satu per satu) ke folder di luar atau di dalam `public_html`, lalu **Extract** ke `public_html/`. Tujuannya: `index.html` dan `.htaccess` berada **langsung** di `public_html/`, bukan di `public_html/dist/` atau `public_html/inb-launch-…/`.
2. Struktur akhir yang benar:
   ```
   public_html/
   ├── .htaccess          ← wajib (tersembunyi)
   ├── index.html  404.html  robots.txt  sitemap.xml
   ├── assets/   (css/ js/ img/ fonts/ icons.svg products-index.json)
   ├── produk/  kategori/  artikel/  galeri/  kontak/  tentang-kami/
   ├── daftar-penawaran/  kalkulator-berat/  kebijakan-privasi/
   ```
3. Hapus file zip dari server setelah ekstrak. Pastikan **tidak ada** folder `_deploy/`, `node_modules/`, `src/`, `.env`, atau `img-source/` di server.
4. Bila mengganti situs lama di folder yang sama: hapus dulu file lama (PHP, `administrator/`, `css/`, `vendors/`, …) **setelah backup** dan sebelum/sesudah ekstrak — jangan biarkan file PHP lama tercampur.

## 6. Langkah D — HTTPS (urutan aman)

1. Pastikan SSL aktif: buka `https://domain/` di browser → gembok valid.
2. Barulah unggah paket **launch**. Bila `.htaccess` produksi terlanjur aktif tanpa SSL, pengunjung melihat peringatan sertifikat; solusi cepat: ekstrak ulang paket **demo** sementara (tanpa paksa HTTPS), perbaiki SSL, lalu pasang lagi paket launch.
3. **HSTS** membuat browser mengingat "selalu HTTPS" selama 1 tahun. Jangan menguji paket launch di domain produksi sebelum SSL benar-benar siap.

## 7. Langkah E — Verifikasi di domain asli

```powershell
powershell -File scripts\verify-live.ps1 -Domain domain-final.co.id -OldDomain niagabajacipacung.com
```

Memeriksa (hanya membaca): beranda 200, sertifikat TLS, HTTP→HTTPS satu lompatan, `www`→kanonik, CSP/header keamanan, HSTS, `robots.txt` + `sitemap.xml`, 11 halaman kunci (canonical, JSON-LD, OG, robots), 404 kustom, aset ber-hash (immutable), gambar OG, berkas yang tidak boleh terlayani, dan **semua redirect URL lama** pada situs lama.

Pemeriksaan manual tambahan (HP sungguhan, jaringan seluler):
- [ ] Beranda terbuka cepat; menu, tombol WhatsApp melayang, dan filter katalog bekerja.
- [ ] Tambah produk ke Daftar Penawaran → kirim via WhatsApp → pesan terisi benar di aplikasi WhatsApp (nomor 0877-8252-1990).
- [ ] Bagikan satu URL produk ke WhatsApp → muncul pratinjau gambar + judul (bila tidak: cache WhatsApp; uji dengan URL baru atau tunggu).
- [ ] `curl.exe -I https://domain/` menampilkan `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Cache-Control`.

## 8. Redirect dari situs lama

Lihat [checklist migrasi](001-inti-niaga-baja-checklist-migrasi.md). Intinya: simpan `…-htaccess-situs-lama.txt` sebagai `.htaccess` di situs **lama**; `verify-live.ps1` menguji semua aturannya.

## 9. Operasional rutin

| Tugas | Cara |
|---|---|
| Ubah harga/stok/produk | Edit `src/_data/products.json` (isi `priceUpdatedAt`) → `npm test` → `package-release.ps1 -Mode launch` → unggah → `verify-live.ps1` |
| Artikel baru | File `.md` di `src/artikel/posts/` (wajib `title, slug, date, summary, cover`) → proses sama |
| Ubah kontak/jam/area | `src/_data/site.json` / `serviceAreas.json` (NAP harus sama dengan Google Business Profile) |
| Cache | Aset ber-hash otomatis berganti URL. HTML dan JSON selalu divalidasi ulang (`no-cache`). Bila hosting memakai **CDN/cache halaman** (situs lama memakai CDN penyedia), *purge cache* dari panel setelah tiap rilis. |
| Rollback | Ekstrak zip rilis sebelumnya ke `public_html/` (hapus isi lama dulu). Cek sha256 zip dengan berkas `.sha256`. |
| **Backup manual (zip)** | Setiap rilis: simpan zip rilis + (opsional) unduh `public_html` dari server. Simpan ≥ 3 rilis terakhir di 2 lokasi. Uji pulihkan sekali setahun ke folder uji. |
| Pemantauan | Google Search Console (404, cakupan, Core Web Vitals lapangan/INP), cek uptime gratis lewat layanan monitoring pilihan Bahri. |

## 10. Troubleshooting

| Gejala | Kemungkinan penyebab | Tindakan |
|---|---|---|
| Error 500 di semua halaman | `.htaccess` memakai modul yang tidak tersedia/ditolak | Ganti `.htaccess` sementara dengan versi kosong, tambah blok bertahap; semua blok sudah di `<IfModule>`, jadi periksa log error hosting; minta penyedia mengaktifkan `AllowOverride` |
| Beranda tampil tapi tanpa gaya | `.htaccess` tidak ikut / CSS 404 / CSP memblokir | Cek `assets/css/main.<hash>.css` ada; buka konsol browser (CSP); pastikan struktur folder benar (bukan `public_html/dist/`) |
| Redirect berputar (ERR_TOO_MANY_REDIRECTS) | SSL di balik proxy tanpa `X-Forwarded-Proto`, atau `SITE_URL` salah | Pastikan `SITE_URL` = alamat HTTPS kanonik; bila penyedia mengakhiri TLS di proxy, minta header `X-Forwarded-Proto` atau pakai paket demo sambil diperiksa |
| Peringatan sertifikat | SSL belum aktif/belum mencakup `www` | Aktifkan/terbitkan sertifikat untuk `domain` dan `www.domain` |
| Huruf tidak berubah (font sistem) | Berkas `.woff2` 404 atau CSP `font-src` | Pastikan `assets/fonts/*.woff2` terunggah |
| Peta tidak muncul | `map.embedUrl` kosong/tidak valid | Isi dengan URL `https://www.google.com/maps/embed?pb=…` (bukan kode `<iframe>`) |
| Pratinjau WhatsApp kosong | Cache WhatsApp / `og:image` tak terjangkau | Pastikan URL gambar OG 200 `image/jpeg`; uji dengan URL baru |
| Redirect URL lama tidak jalan | `.htaccess` situs lama belum dipasang / situs lama bukan Apache/LiteSpeed | Pasang file; lihat `verify-live.ps1` bagian "Redirect situs lama" |
| `403` pada `/` | Tidak ada `index.html` di folder | Struktur ekstrak salah (lihat Langkah C) |
| Ingin mencabut HSTS | Salah paksa HTTPS | Kirim `Strict-Transport-Security: max-age=0` lewat HTTPS valid; tunggu browser memperbarui |

## 11. Catatan LiteSpeed vs Apache

- Situs lama berjalan di LiteSpeed (header `hcdn` Hostinger). LiteSpeed membaca `.htaccess` dan mendukung `RewriteRule`, `Header`, dan `FilesMatch` yang dipakai di sini; uji pada Apache 2.4 nyata lulus 49 pemeriksaan, tetapi **perilaku persis di host Bahri harus diverifikasi dengan `verify-live.ps1`** setelah upload.
- Header `Server` diatur penyedia (tidak bisa diubah dari `.htaccess`).
- Kompresi (`mod_deflate`) bergantung konfigurasi penyedia; bila tidak aktif, cukup aktifkan kompresi di panel.

## 12. Keamanan operasional

- Aktifkan 2FA pada akun hosting dan registrar domain; gunakan kata sandi unik; jangan membagikan akses FTP lewat chat.
- Token GitHub (PAT) **tidak pernah** ditaruh di server atau repo. Server hanya menerima file statis.
- Setelah go-live, hapus akses FTP lama/akun yang tak terpakai; ganti kata sandi bila pernah dibagikan.
- Jangan unggah `.env`, `releases/`, `img-source/`, atau zip backup ke `public_html`.

## 13. Apa yang sudah diuji (bukan klaim)

| Hal | Bukti |
|---|---|
| Paket zip berisi `.htaccess`, tanpa `_deploy`, entri `/`; **dapat diekstrak benar di Linux** (Alpine `unzip`: folder + berkas tersembunyi utuh) | `package-release.ps1 -Mode demo` + ekstrak di container |
| `.htaccess` (pra-rilis & produksi) pada Apache 2.4 nyata: 49 pemeriksaan | `scripts/verify-htaccess.ps1` |
| `verify-live.ps1` mode demo terhadap Apache lokal: 30 pemeriksaan | gladi bersih |
| Rilis produksi saat data bersih: gate lolos, `robots` Allow + Sitemap, tanpa banner demo, HSTS + `upgrade-insecure-requests`, canonical benar, 84 tes lulus | gladi go-live pada salinan data sementara (data asli dipulihkan identik) |
| **Belum terukur:** perilaku di hosting nyata (TLS, LiteSpeed, CDN penyedia) dan skor Lighthouse di domain HTTPS asli | lakukan di Langkah E + checklist go-live |
