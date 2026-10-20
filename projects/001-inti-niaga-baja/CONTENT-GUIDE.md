# Panduan Mengubah Konten (tanpa ngoding)

Semua konten ada di file JSON/Markdown. Setelah mengubah, jalankan `docker compose run --rm app npm run build` (validasi otomatis; jika ada salah isi, build berhenti dan menjelaskan di mana).

| Mau ubah | Edit file | Catatan |
|---|---|---|
| Alamat, telepon, email, jam buka, sosmed, nomor WA, template pesan WA | `src/_data/site.json` | Nomor WA boleh dalam format 08xx/+62/62; di file ini simpan versi `628xx` dan tampilannya (`display`) |
| Peta | `src/_data/site.json` → `map.embedUrl` | Isi dengan URL `src` dari Google Maps > Bagikan > Sematkan peta. Harus berbentuk `https://www.google.com/maps/embed?pb=...` (hanya URL, bukan kode `<iframe>`). Peta baru dimuat saat pengunjung menekan tombol |
| Produk, varian, harga, stok | `src/_data/products.json` | Harga kosong = `null` (tampil "Hubungi kami untuk harga terbaik"). Jika harga diisi, isi juga `priceUpdatedAt` (YYYY-MM-DD) |
| Kategori | `src/_data/categories.json` | |
| Area layanan & info pengiriman | `src/_data/serviceAreas.json` | |
| Keunggulan, layanan, testimoni | `advantages.json`, `services.json`, `testimonials.json` | |
| Artikel | `src/artikel/posts/<slug>.md` | Nama file = `slug`. Wajib: `title`, `slug`, `date` (YYYY-MM-DD), `summary` (≤170 karakter, jadi meta description), `cover` (nama ikon profil, mis. `i-wf`) |
| Foto | taruh di `img-source/`, daftarkan di `src/_data/images.json` (wajib `alt`), lalu `npm run images` | |
| Redirect URL lama | `src/_data/redirects.json` | Tujuan hanya path internal |

## Menandai data sudah asli

Ubah `"dummy": true` menjadi `"dummy": false` pada objek yang sudah diganti dengan data asli (pada **produk**: produk **dan** setiap variannya, dan `needsVerification` → `false`; pada berkas lain baris `dummy` boleh dihapus). Cek sisa data contoh: `npm run check:dummy -- --list`; daftar lengkap bergaris besar: `notes/2-organize/projects/001-inti-niaga-baja-daftar-data-dummy.md`.
Build produksi (`npm run build:launch`) **baru lolos bila tidak ada lagi data DUMMY**, tidak ada gambar berstatus `review`, tidak ada catatan `needsReview`, dan `SITE_URL` sudah domain asli.

## Membuat paket untuk diunggah

```powershell
powershell -File scripts/package-release.ps1 -Mode demo                                   # demo/gladi (noindex)
powershell -File scripts/package-release.ps1 -Mode launch -SiteUrl https://domain.co.id   # produksi (gate aktif)
powershell -File scripts/verify-live.ps1 -Domain domain.co.id                              # periksa setelah diunggah
```
Panduan lengkap: `notes/2-organize/projects/001-inti-niaga-baja-panduan-deploy.md`.
