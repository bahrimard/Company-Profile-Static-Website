# Daftar Data DUMMY — wajib diganti sebelum go-live

> **Dibuat otomatis** oleh `npm run check:dummy -- --md` pada 2026-10-20. Jangan diedit tangan: ganti datanya lalu jalankan ulang perintah itu (lihat bagian "Cara memperbarui").

**Ringkasan:** 54 entri data DUMMY di 7 berkas · 21 gambar berstatus `review` · 6 catatan `needsReview`.

Selama angka-angka ini belum nol, `npm run build:launch` **menolak** membangun rilis produksi (gate go-live).

## Cara mengganti dan menandai selesai

1. Buka berkas data di `projects/001-inti-niaga-baja/src/_data/` (panduan: `CONTENT-GUIDE.md`).
2. Ganti nilainya dengan data asli.
3. Ubah penanda `"dummy": true` menjadi **`"dummy": false`** pada objek itu (pada produk: produk **dan** setiap variannya; set juga `needsVerification` ke `false`). Pada berkas selain `products.json`, `testimonials.json`, dan `advantages.json` baris `dummy` boleh dihapus.
4. Jalankan `docker compose run --rm app npm run check:dummy` — angka harus turun.
5. Ulangi sampai nol, lalu `npm run build:launch`.

## 1. Data pada berkas JSON

| Berkas | Entri | Apa yang harus dilakukan |
|---|---:|---|
| `about.json` | 3 | Profil singkat, visi, dan misi (cerita asal nama dari situs lama sudah asli). Sesuaikan dengan fakta usaha. |
| `advantages.json` | 5 | Lima keunggulan di beranda. Hanya klaim yang benar-benar bisa dipenuhi (mis. "Material ber-SNI", "Gratis ongkir"). |
| `gallery.json` | 5 | Keterangan foto galeri (ditulis Claude). Periksa kesesuaian dengan foto dan lakukan crop/blur bila perlu. |
| `products.json` | 28 | Katalog: nama, ukuran, berat teoritis, harga, stok, tanggal pembaruan harga. Ganti dengan data asli; harga yang belum pasti = `null` (tampil "Hubungi kami untuk harga terbaik"). Isi `priceUpdatedAt` bila harga diisi. |
| `serviceAreas.json` | 1 | Daftar kecamatan layanan serta syarat pengiriman (radius gratis ongkir, minimal belanja, batas jam same-day). |
| `site.json` | 9 | Data usaha: alamat, koordinat, telepon, email, jam operasional, sosmed, URL peta, SEO default. Harus data asli dan **identik** dengan Google Business Profile (NAP). Nomor WhatsApp sudah ASLI dan tidak termasuk daftar ini. |
| `testimonials.json` | 3 | **Nama fiktif.** Jangan dipublikasikan sebagai asli. Ganti dengan testimoni pelanggan nyata yang memberi izin, atau hapus bagian testimoni dari beranda. |

### `about.json` — 3 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `profile` | — |
| `vision` | — |
| `mission` | — |

### `advantages.json` — 5 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `[0]` | Stok lengkap & siap kirim |
| `[1]` | Harga grosir & eceran |
| `[2]` | Material ber-SNI |
| `[3]` | Armada sendiri |
| `[4]` | Konsultasi gratis |

### `gallery.json` — 5 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `[0]` | gal-1 |
| `[1]` | gal-2 |
| `[2]` | gal-3 |
| `[3]` | gal-4 |
| `[4]` | gal-5 |

### `products.json` — 28 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `[0]` | Besi WF (Wide Flange) |
| `[1]` | Besi H-Beam |
| `[2]` | Besi I-Beam |
| `[3]` | Besi Kanal UNP |
| `[4]` | Besi Kanal CNP (C Lip) |
| `[5]` | Besi Beton Ulir SNI |
| `[6]` | Besi Beton Polos SNI |
| `[7]` | Wiremesh |
| `[8]` | Kawat Bendrat |
| `[9]` | Besi Hollow Kotak (Persegi) |
| `[10]` | Besi Hollow Persegi Panjang |
| `[11]` | Besi Hollow Galvanis |
| `[12]` | Pipa Besi Hitam |
| `[13]` | Pipa Besi Galvanis |
| `[14]` | Pipa Seamless (Hitam) |
| `[15]` | Kanal C Baja Ringan (Truss) |
| `[16]` | Reng Baja Ringan |
| `[17]` | Atap Spandek |
| `[18]` | Bondek (Floor Deck) |
| `[19]` | Seng Gelombang (BJLS) |
| `[20]` | Genteng Metal Pasir |
| `[21]` | Atap Gelombang Transparan |
| `[22]` | Nok Spandek |
| `[23]` | Nok Genteng Pasir |
| `[24]` | Nok Translucent |
| `[25]` | Aluminium Foil (Alufoil) |
| `[26]` | Sekrup Self Drilling (Roofing) |
| `[27]` | Kawat Las (Elektroda) |

### `serviceAreas.json` — 1 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `(seluruh berkas)` | — |

### `site.json` — 9 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `contact.phone` | (021) 0000-0000 |
| `contact.email` | info@intiniagabaja.test |
| `address` | — |
| `geo` | — |
| `hours` | — |
| `social.facebook` | https://facebook.com/intiniagabaja.dummy |
| `social.instagram` | https://instagram.com/intiniagabaja.dummy |
| `map` | — |
| `seo` | — |

### `testimonials.json` — 3 entri

| Lokasi (path) | Isi/label saat ini |
|---|---|
| `[0]` | Pak Hendra |
| `[1]` | Ibu Rina |
| `[2]` | Mas Agus |

## 2. Gambar berstatus `review` (hak pakai/merek/kualitas belum jelas)

Ubah `use` menjadi `ok` di `src/_data/images.json` **hanya** setelah foto itu milik sendiri atau izin pakainya jelas, tanpa logo/merek pihak lain, dan data sensitif (nomor telepon lama, plat nomor, wajah) sudah di-crop/blur. Atau ganti dengan foto baru.

| ID | Catatan |
|---|---|
| `p-kawat-bendrat` | Kemungkinan foto internet; kualitas rendah (550px). |
| `p-wiremesh` | Resolusi rendah, latar putih. |
| `p-sekrup-self-drilling` | Merek PROFIT terlihat di kemasan; verifikasi apakah toko menjual merek ini. |
| `p-nok-spandek` | Latar putih; kemungkinan foto internet. |
| `p-bondek` | Kemungkinan foto internet. |
| `p-spandek-merah` | Kemungkinan foto internet. |
| `p-spandek-silver` | Kemungkinan foto internet. |
| `p-nok-genteng-pasir` | Kemungkinan foto internet. |
| `p-atap-transparan` | Kemungkinan foto internet; kecil (350px). |
| `p-aluminium-foil` | Kemungkinan foto internet. |
| `p-kanal-c` | Kemungkinan foto sendiri/gudang; verifikasi. |
| `p-kawat-las` | Poster bergaya promosi; merek NIKKO STEEL terlihat; verifikasi merek dan hak pakai. |
| `g-genteng-metal-pasir` | Dipakai di galeri lama (bercampur dengan produk). Pakai sebagai foto produk kedua. |
| `g-bondek-berkarat` | Foto galeri lama; cocok sebagai foto produk bondek. |
| `g-bondek-galvanis` | Foto galeri lama; cocok sebagai foto produk bondek. |
| `g-atap-merah-rumah` | Asal foto belum jelas (kemungkinan bukan proyek sendiri). |
| `g-spandek-merah-tumpuk` | Foto galeri lama; cocok sebagai foto produk spandek. |
| `g-spandek-gudang` | Foto galeri lama; asal belum jelas. |
| `s-toko-truk-pengiriman` | FOTO ASLI TOKO. Papan nama memuat nomor lama; plat truk terlihat sebagian. Pertimbangkan crop/blur. |
| `s-rangka-atap-proyek` | FOTO ASLI TOKO. Papan nama dengan nomor lama; ada pekerja terlihat. |
| `s-bondek-di-truk` | FOTO ASLI TOKO. Plat truk terlihat sebagian. |

## 3. Catatan `needsReview` (artikel & galeri)

- artikel/pengadaan-besi-baja-konstruksi-pengertian-manfaat-keunggulan.md
- artikel/pusat-distributor-besi-baja-material-konstruksi-banten.md
- galeri gal-1: Papan nama toko di foto memuat nomor telepon lama; Plat nomor kendaraan terlihat sebagian
- galeri gal-2: Papan nama toko di foto memuat nomor telepon lama; Ada pekerja yang terlihat di foto
- galeri gal-3: Plat nomor kendaraan terlihat sebagian
- galeri gal-5: Asal foto belum jelas (mungkin bukan proyek sendiri)

## 4. Tindakan manual di luar data JSON

- [ ] **Domain final** → `SITE_URL` pada `.env` (gate menolak `.local/.test/localhost`).
- [ ] **Logo asli** (vektor/PNG transparan) menggantikan JPEG lama; verifikasi warna navy `#0C2B5C` / oranye `#F26906`.
- [ ] **URL embed Google Maps** resmi pada `site.json → map.embedUrl` (hanya URL `https://www.google.com/maps/embed?pb=…`).
- [ ] **Foto produk milik sendiri** untuk hollow, baja profil, pipa, dan besi beton (belum ada foto sama sekali di situs lama).
- [ ] **Klaim "SNI"** (beranda, artikel, produk): pastikan setiap produk yang diklaim memang bersertifikat SNI.
- [ ] **Merek pada foto** (PROFIT, NIKKO STEEL): benar dijual toko dan boleh dipakai; bila tidak, ganti foto.
- [ ] **Kebijakan Privasi**: tinjau (draf umum) oleh pihak yang paham UU PDP; perbarui bila Fase 2 menyimpan data.
- [ ] **Artikel #10** semula memuat alamat/WA/tahun lama; kini memakai variabel dari `site.json` — baca ulang setelah data asli masuk.
- [ ] **Google Business Profile**: samakan nama, alamat, telepon, jam, dan situs dengan `site.json`.

## Cara memperbarui dokumen ini

```bash
docker compose run --rm app node scripts/check-dummy.mjs --md --out=.tmp-dummy.md
```

Lalu salin `.tmp-dummy.md` ke `notes/2-organize/projects/001-inti-niaga-baja-daftar-data-dummy.md`.
