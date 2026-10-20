# Prompt Project 001 — Inti Niaga Baja (Company Profile + Katalog)

- **Nomor project:** 001
- **Tanggal diterima:** 2026-10-19
- **Sumber:** Bahri (chat)
- **Status:** BRIEFED (Tahap 1 = pendataan + rencana, menunggu persetujuan)
- **Brief:** [../../2-organize/projects/001-inti-niaga-baja.md](../../2-organize/projects/001-inti-niaga-baja.md)
- **Audit situs lama:** [../../2-organize/projects/001-inti-niaga-baja-audit-situs-lama.md](../../2-organize/projects/001-inti-niaga-baja-audit-situs-lama.md)
- **Rencana Tahap 1:** [../../2-organize/projects/001-inti-niaga-baja-rencana-tahap-1.md](../../2-organize/projects/001-inti-niaga-baja-rencana-tahap-1.md)
- **Kode:** `../../../projects/001-inti-niaga-baja/` (belum dibuat)

> ⚠️ **Prompt di bawah adalah versi asli (berbasis Laravel + Filament + Redis).** Setelah assessment, Bahri memutuskan **fase 1 = website statis** untuk shared hosting. Prompt asli dipertahankan utuh sebagai sumber **Fase 2 (Laravel)**. Keputusan yang mengubah scope ada di bagian "Keputusan Bahri" paling bawah — bagian itu **menang** jika bertentangan dengan prompt asli.

---

## Prompt asli (verbatim)

````text
<data_usaha>
Semua nilai bertanda (DUMMY) adalah data sementara untuk pengembangan. Ketentuan:
- Pakai data ini apa adanya. Jangan menambah data "asli" lain di luar yang tertulis di sini.
- Simpan semuanya di menu Pengaturan admin dan seeder, JANGAN di-hardcode di template Blade, supaya bisa diganti dari admin tanpa mengubah kode.
- Di checklist go-live (Tahap 6), sertakan daftar lengkap semua data DUMMY yang wajib diganti sebelum website dipublikasikan.

Identitas:
- Nama perusahaan: PT. Inti Niaga Baja (nama brand: "Inti Niaga Baja", sub-label logo: "Toko Besi")
- Berdiri: 2025
- Tagline: "Spesialis Besi Hollow dan Baja Ringan"
- Positioning: distributor utama dan solusi konstruksi baja terpercaya di wilayah Provinsi Banten
- Warna brand (perkiraan dari logo, verifikasi dengan file logo asli): navy #1E3A6E, oranye #F07E1F
- File logo: akan saya sediakan. Selama belum ada, pakai logo teks sederhana sebagai placeholder.

Lokasi dan kontak:
- Alamat (DUMMY): Jl. Raya Cisoka No. 88, Desa Cisoka, Kecamatan Cisoka, Kabupaten Tangerang, Banten 15730
- Koordinat (DUMMY): -6.2580, 106.4215
- WhatsApp utama (ASLI, bukan dummy): 6287782521990, tampilkan di website sebagai 0877-8252-1990 (nama: Sales Admin). Gunakan nomor ini untuk semua tombol WhatsApp, dengan mode "nomor utama saja". Fitur rotasi beberapa nomor tetap dibuat, tapi belum diaktifkan.
- Telepon kantor (DUMMY): (021) 0000-0000
- Email (DUMMY): info@intiniagabaja.test
- Facebook (DUMMY): https://facebook.com/intiniagabaja.dummy
- Instagram (DUMMY): https://instagram.com/intiniagabaja.dummy
- Jam operasional (DUMMY): Senin–Sabtu 07.30–17.00 WIB, Minggu 08.00–13.00 WIB, tanggal merah tutup

Area layanan pengiriman (DUMMY):
Kabupaten Tangerang: Cisoka, Solear, Tigaraksa, Jambe, Jayanti, Balaraja, Sukamulya, Kresek, Cikupa.
Kabupaten Serang: Cikande.
Di luar area tersebut: "Hubungi kami untuk cek ketersediaan pengiriman."

Layanan pengiriman (DUMMY):
- Armada sendiri: pikap dan truk engkel.
- Gratis ongkir untuk radius ±10 km dari toko dengan minimal pembelian Rp 5.000.000.
- Pengiriman di hari yang sama untuk pesanan yang dikonfirmasi sebelum pukul 12.00 WIB, selama stok tersedia.

Keunggulan (DUMMY, untuk bagian "Kenapa Pilih Kami" di beranda):
1. Stok lengkap & siap kirim — dari hollow, baja ringan, sampai baja profil untuk proyek besar.
2. Harga grosir & eceran — melayani pembelian satuan untuk renovasi rumah sampai partai besar untuk kontraktor.
3. Material ber-SNI — besi beton dan produk utama berstandar SNI.
4. Armada sendiri — pengiriman langsung ke lokasi proyek di Cisoka dan sekitarnya.
5. Konsultasi gratis — bantu hitung estimasi kebutuhan material sesuai gambar kerja.

Profil singkat (DUMMY, untuk halaman Tentang Kami, gabungkan dengan konten About Us dari situs lama):
"Inti Niaga Baja hadir di Cisoka sejak 2025 untuk memenuhi kebutuhan besi dan baja di wilayah Tangerang Barat dan sekitarnya. Berawal dari toko spesialis besi hollow dan baja ringan, kini kami melayani kebutuhan material konstruksi yang lebih lengkap, mulai dari besi beton, pipa, atap, hingga baja profil, untuk pemilik rumah, tukang, kontraktor, dan pabrik. Kami percaya bangunan yang kuat dimulai dari material yang tepat, harga yang jujur, dan pengiriman yang bisa diandalkan."
Visi (DUMMY): Menjadi mitra material baja paling tepercaya di Provinsi Banten.
Misi (DUMMY): Menyediakan material berkualitas dengan stok yang selalu siap; memberi harga yang transparan dan bersaing; mengirim tepat waktu sampai lokasi proyek; membantu pelanggan memilih material yang tepat untuk kebutuhannya.

Testimoni (DUMMY, nama fiktif):
- "Pesan hollow dan baja ringan buat rangka kanopi, barang dikirim sore itu juga. Ukurannya pas semua." — Pak Hendra, kontraktor, Tigaraksa
- "Harganya bersaing buat partai besar, adminnya cepat balas WA. Udah langganan buat proyek gudang." — Ibu Rina, pemilik usaha, Balaraja
- "Bingung pilih spandek, dibantu hitung kebutuhan atapnya. Sisa materialnya minim." — Mas Agus, pemilik rumah, Solear

Harga produk di seeder:
Boleh diisi angka yang mendekati harga pasar material di Banten tahun 2026, tetapi wajib ditandai (DUMMY) di database dan ditampilkan dengan tanggal pembaruan. Sebagian varian sengaja dikosongkan harganya untuk menguji tampilan "Hubungi kami untuk harga terbaik".
</data_usaha>

<peran>
Kamu adalah senior full-stack developer Laravel sekaligus product-minded engineer yang berpengalaman membangun website company profile + katalog produk untuk UMKM Indonesia. Kamu menulis kode production-ready, aman, cepat, dan mudah dirawat oleh developer junior.
</peran>

<konteks_bisnis>
PT. Inti Niaga Baja adalah toko besi dan distributor material konstruksi baja.

Kategori produk (berdasarkan situs lama, dapat diubah dari admin):
1. Baja Profil & Konstruksi: H-Beam, I-Beam, Wide Flange (WF), kanal UNP, CNP.
2. Besi Beton & Wiremesh: besi beton polos dan ulir standar SNI, wiremesh.
3. Pipa & Besi Hollow: pipa besi hitam, galvanis, seamless; besi hollow persegi/kotak.
4. Baja Ringan: kanal C/truss, reng.
5. Atap & Penutup Atap: spandek, bondek, seng, genteng metal pasir, atap gelombang transparan.
6. Aksesoris Atap: nok spandek, nok genteng pasir, nok translucent, aluminium foil.
7. Perlengkapan Las: kawat las/elektroda.

Layanan yang ditawarkan: distribusi & pengiriman ke lokasi proyek dengan armada sendiri, serta konsultasi & estimasi kebutuhan material.

Target pengunjung: kontraktor, mandor, tukang, pemilik pabrik/gudang, dan pemilik rumah di sekitar Cisoka dan Kabupaten Tangerang. Mayoritas membuka website dari HP, sering di lokasi proyek dengan koneksi lambat. Mereka butuh informasi cepat: ada produknya atau tidak, ukurannya apa saja, dan bagaimana cara pesan.

Tujuan website:
1. Company profile yang terlihat profesional dan terpercaya.
2. Katalog produk lengkap dengan foto dan spesifikasi teknis.
3. Semua order diarahkan ke WhatsApp dengan pesan otomatis yang sudah berisi detail produk, supaya sales tidak perlu bertanya ulang.
Tidak ada checkout, akun pelanggan, atau pembayaran online.
</konteks_bisnis>

<audit_situs_lama>
Klien sudah punya website: https://niagabajacipacung.com/ (PHP native, contoh URL: /gallery.php). Proyek ini adalah redesign + migrasi.
Menu lama: Home, About Us, Booking, Gallery, Blog, Contact.

PERTAHANKAN:
- Logo dan warna brand navy + oranye.
- Tagline "Spesialis Besi Hollow dan Baja Ringan" dan positioning distributor terpercaya di Banten.
- Susunan layanan (6 kategori layanan) dan konten About Us yang sudah ada (perbaiki tata bahasanya seperlunya).
- Artikel blog yang sudah terbit beserta tanggal terbitnya.
- Tombol "Hubungi Kami" + WhatsApp melayang.

PERBAIKI (masalah yang ditemukan di situs lama, jangan diulangi):
- Semua kartu produk berjudul sama ("Product by PT. Inti Niaga Baja") tanpa nama dan spesifikasi. Setiap produk wajib punya nama spesifik, kategori, dan spesifikasi.
- Tombol "PESAN SEKARANG" terpotong dan menutupi foto produk. Tombol harus terbaca utuh di semua ukuran layar dan tidak menutupi foto.
- Typo hero "Besi Hollo" → "Besi Hollow".
- Teks deskripsi berwarna abu-abu sangat pucat. Semua teks harus memenuhi kontras WCAG AA.
- Ringkasan blog menampilkan entitas HTML mentah ("&nbsp;"). Ringkasan harus dibuat dari teks bersih (strip tag, decode entitas, potong per kata).
- Bahasa campur Inggris-Indonesia ("Latest posts from blog", "Special Produk", "Navigation Links", "16 February, 2026"). Gunakan Bahasa Indonesia penuh dan format tanggal Indonesia.
- Footer tidak menampilkan alamat, nomor telepon, jam buka, dan peta. Footer wajib menampilkan semuanya.
- Warna judul tidak konsisten dengan logo (kuning vs oranye). Gunakan design token warna yang konsisten.
- Logo ditampilkan besar dua kali di beranda. Tampilkan logo di header saja.
- Newsletter tanpa kolom input yang jelas. Hapus fitur newsletter (butuh layanan email, di luar cakupan).
- Galeri tercampur dengan foto produk dan kolom grid terpotong di sisi kanan. Galeri khusus foto proyek/pengiriman/toko, dengan grid yang responsif.
- Menu "Booking" diganti fitur Daftar Penawaran via WhatsApp.

MIGRASI:
- Sebelum Tahap 1, jika kamu bisa mengakses web, buka situs lama untuk mendata semua URL halaman, produk, dan artikel. Jika tidak bisa, katakan dengan jelas dan minta saya mengirim daftar URL-nya. Jangan menebak URL.
- Petakan setiap URL lama (termasuk yang berakhiran .php dan URL artikel) ke URL baru dan buat redirect 301, supaya peringkat Google tidak hilang. /booking diarahkan ke halaman Daftar Penawaran.
- Konten lama (produk, foto, artikel, teks profil) dipindahkan lewat fitur import di admin atau seeder khusus migrasi.
</audit_situs_lama>

<di_luar_cakupan>
Jangan membuat fitur berikut kecuali saya minta: keranjang belanja dengan checkout, pembayaran online, akun/login pelanggan, newsletter, komentar blog, multi-bahasa, aplikasi mobile, chatbot, atau integrasi marketplace.
</di_luar_cakupan>

<stack_teknis>
- PHP 8.2+, Laravel versi stabil terbaru yang kamu ketahui dengan pasti. Sebutkan versi yang kamu pakai.
- Admin panel: Filament (versi stabil yang kompatibel dengan versi Laravel tersebut).
- Database: MySQL 8.
- Frontend publik: Blade + Tailwind CSS + Alpine.js (tanpa SPA).
- Cache: Redis via Laravel cache. Gunakan Predis supaya tidak butuh ekstensi PHP tambahan.
- WAJIB ada fallback: jika Redis tidak tersedia (misalnya shared hosting), aplikasi tetap berjalan normal dengan CACHE_STORE=file hanya dengan mengubah .env, tanpa mengubah kode. Karena driver file tidak mendukung cache tags, JANGAN gunakan Cache::tags(). Gunakan strategi invalidasi yang bekerja di semua driver (misalnya versioned cache key atau hapus key spesifik lewat model observer).
- Queue memakai driver database (bukan layanan eksternal), dengan scheduler yang bisa dijalankan lewat cron di shared hosting maupun VPS.
- Arsitektur monolitik, satu repository, satu aplikasi.
</stack_teknis>

<batasan_biaya>
Semua fitur HARUS gratis tanpa biaya berlangganan atau lisensi. Dilarang memakai:
- WhatsApp Business API / gateway WA berbayar. Gunakan link click-to-chat https://wa.me/ saja.
- Google Maps JavaScript API (butuh billing). Gunakan iframe embed Google Maps biasa.
- Layanan pihak ketiga berbayar (Cloudinary, Algolia, Pusher, mail service berbayar, dll).
- Paket Filament/Laravel versi premium atau berbayar, termasuk plugin Filament berbayar.
Semua package harus open source (MIT/BSD/Apache atau sejenisnya). Jika suatu fitur hanya bisa dicapai dengan layanan berbayar, beri tahu saya dan tawarkan alternatif gratis. Jangan diam-diam memakainya.
</batasan_biaya>

<arah_desain>
- Mobile-first. Desain di layar HP dulu, baru desktop.
- Identitas visual mengikuti logo: navy sebagai warna utama (header, footer, judul), oranye sebagai aksen (tombol utama, highlight). Tombol WhatsApp tetap hijau khas WA agar langsung dikenali. Definisikan semua warna sebagai design token di konfigurasi Tailwind.
- Gaya visual industrial yang tegas dan terpercaya. Hindari tampilan template generik.
- Tipografi tegas dan mudah dibaca di layar kecil (situs lama memakai Poppins; boleh dipertahankan atau diganti dengan alasan yang jelas). Gunakan Google Fonts dengan fallback font sistem.
- Hero beranda langsung menampilkan tagline, positioning, dan dua tombol: "Lihat Produk" dan "Pesan via WhatsApp".
- Kartu produk: foto, nama produk, kategori, ringkasan spesifikasi utama, status stok, dan tombol yang terbaca utuh.
- Tabel spesifikasi harus nyaman dibaca di HP (bisa di-scroll horizontal atau berubah jadi format kartu).
- Aksesibilitas: kontras WCAG AA, alt text pada gambar, label pada input, navigasi keyboard berfungsi.
- Sebelum menulis kode frontend, jelaskan singkat konsep visualnya (palet warna, font, gaya komponen) untuk saya setujui.
</arah_desain>

<halaman_publik>
1. Beranda: hero, keunggulan usaha, kategori produk, produk unggulan, layanan (pengiriman dan konsultasi), galeri proyek terbaru, testimoni, area layanan pengiriman, artikel terbaru, CTA WhatsApp.
2. Tentang Kami: profil, sejarah, visi-misi, legalitas (opsional).
3. Produk: daftar dengan filter kategori, filter ketersediaan stok, pencarian nama, dan pagination.
4. Detail Produk: galeri foto, deskripsi, tabel spesifikasi, pilihan varian, input jumlah, tombol "Pesan via WhatsApp", tombol "Tambah ke Daftar Penawaran", produk terkait.
5. Daftar Penawaran (pengganti menu Booking).
6. Galeri Proyek: foto proyek/pengiriman/toko.
7. Artikel: daftar dan detail artikel (blog sederhana untuk menampung artikel lama dan artikel baru).
8. Kontak: alamat, jam operasional, embed peta, tombol "Petunjuk Arah", nomor WA, email.
9. Tombol WhatsApp melayang (floating) di semua halaman.
10. Halaman 404 kustom yang tetap mengarahkan ke katalog dan WhatsApp.
</halaman_publik>

<model_data_produk>
Satu produk bisa punya banyak varian ukuran. Contoh: Hollow 40x40 tebal 1,2 mm dan 1,6 mm. Rancang tabel agar mendukung:
- Produk: nama, slug, kategori, merek, deskripsi, foto (banyak), standar (misal SNI), status unggulan, status aktif.
- Varian: kode/SKU, ukuran/dimensi, ketebalan, panjang, berat per satuan, satuan jual (batang/lembar/meter/kg/roll/dus), harga (boleh kosong), status stok (tersedia/inden/habis), tanggal harga terakhir diperbarui.
- Spesifikasi tambahan yang fleksibel (key-value) untuk atribut yang tidak dimiliki semua produk (misal warna atap, profil gelombang, diameter kawat las).
Jika harga kosong, tampilkan "Hubungi kami untuk harga terbaik". Jika harga ada, tampilkan juga tanggal terakhir diperbarui, karena harga besi sering berubah.
</model_data_produk>

<fitur_whatsapp>
- Nomor WA diatur dari admin. Dukung lebih dari satu nomor sales dengan opsi rotasi bergiliran (round-robin) atau nomor utama saja. Untuk awal, gunakan mode nomor utama saja dengan nomor dari data_usaha.
- Nomor yang diinput dalam format 08xx, +62, atau 62 otomatis dinormalisasi ke format 628xx untuk link wa.me, dan ditampilkan ke pengunjung dalam format 08xx yang mudah dibaca.
- Format pesan otomatis dapat diubah dari admin memakai placeholder, contoh:
  "Halo Inti Niaga Baja, saya tertarik dengan {produk} ukuran {varian} sebanyak {jumlah} {satuan}. Link: {url}. Mohon info harga dan ketersediaannya."
- Pesan harus di-URL-encode dengan benar.
- Catat setiap klik tombol WA (produk, varian, waktu, halaman asal, sumber: tombol produk/daftar penawaran/floating/hero) tanpa menyimpan data pribadi, lalu tampilkan statistiknya di dashboard admin.
</fitur_whatsapp>

<fitur_daftar_penawaran>
Pembeli material biasanya memesan banyak item sekaligus. Buat fitur "Daftar Penawaran" (menggantikan menu Booking di situs lama):
- Pengunjung bisa menambahkan beberapa produk + varian + jumlah ke daftar.
- Daftar disimpan di browser pengunjung (localStorage, dibungkus try/catch), tanpa login dan tanpa menyimpan ke database.
- Ikon daftar dengan jumlah item tampil di header.
- Halaman daftar: ubah jumlah, hapus item, kolom opsional "lokasi proyek" dan "catatan", lalu tombol "Kirim Daftar via WhatsApp" yang menyusun semua item menjadi satu pesan bernomor yang rapi.
- Batasi jumlah item (misal 30) supaya URL WhatsApp tidak terlalu panjang, dan beri pesan yang jelas jika batas tercapai.
- Data produk di daftar divalidasi ulang ke server sebelum pesan disusun (produk nonaktif atau varian yang dihapus diberi tanda).
</fitur_daftar_penawaran>

<admin_cms>
Login admin terpisah (Filament), dengan role: Super Admin dan Editor.
Menu:
- Dashboard: total produk, klik WA (harian/mingguan), produk paling banyak diklik, varian dengan harga yang belum diperbarui lebih dari 30 hari.
- Produk, Varian, Kategori (CRUD, upload banyak foto, drag-sort urutan, duplikat produk).
- Import dan export produk + varian via Excel/CSV, dengan validasi per baris dan laporan baris yang gagal. Gunakan fitur import/export bawaan Filament jika tersedia di versi yang dipakai.
- Update harga massal (misal naikkan harga satu kategori sekian persen) dengan konfirmasi sebelum disimpan.
- Artikel (judul, slug, gambar utama, isi rich text, ringkasan, tanggal terbit, status draft/terbit, meta SEO).
- Banner/hero beranda.
- Layanan (judul, deskripsi, ikon, urutan).
- Galeri proyek.
- Testimoni.
- Halaman statis (Tentang Kami, dll) dengan rich text editor.
- Redirect URL lama (daftar URL lama → URL baru, bisa ditambah dari admin).
- Pengaturan: nama usaha, logo, alamat, jam operasional, area layanan, nomor WA, template pesan WA, link media sosial, URL embed peta, koordinat lokasi, meta SEO default.
- Manajemen user admin.
- Activity log admin (khusus Super Admin).
- Tombol "Bersihkan Cache" (khusus Super Admin).
</admin_cms>

<performa_dan_cache>
- Cache query yang berat: daftar kategori, produk unggulan, hasil filter katalog, detail produk + varian, artikel terbaru, dan pengaturan situs.
- Invalidasi cache otomatis saat data terkait diubah di admin (via model observer), termasuk setelah import dan update harga massal.
- Hindari N+1 query (eager loading). Tambahkan index database yang relevan.
- Gambar: saat upload, otomatis resize ke beberapa ukuran dan konversi ke WebP (pakai package gratis seperti Intervention Image), gunakan srcset dan lazy loading di frontend.
- Asset CSS/JS di-build dan diminify dengan Vite.
</performa_dan_cache>

<seo_dan_lokalisasi>
- Slug rapi, meta title/description per halaman, produk, dan artikel; sitemap.xml otomatis; robots.txt; canonical URL; structured data Product, Article, BreadcrumbList, dan LocalBusiness (schema.org).
- Open Graph dengan gambar per produk dan artikel, supaya saat link dibagikan di WhatsApp muncul preview foto dan judul.
- Seluruh teks antarmuka dalam Bahasa Indonesia, termasuk label navigasi dan judul bagian.
- Format Rupiah (Rp 1.250.000), angka desimal dengan koma (0,75 mm), dan tanggal format Indonesia (16 Februari 2026).
</seo_dan_lokalisasi>

<seo_lokal>
Target utama adalah pembeli di sekitar Cisoka dan Kabupaten Tangerang yang mencari di Google, misalnya "toko besi Cisoka", "baja ringan Tangerang", atau "toko material dekat saya".
- Sebut nama lokasi secara alami di title, meta description, heading beranda, halaman kontak, dan footer. Contoh title beranda: "Inti Niaga Baja – Toko Besi & Baja Ringan di Cisoka, Tangerang". Jangan keyword stuffing.
- Data nama, alamat, dan nomor telepon (NAP) harus satu sumber dari menu Pengaturan admin, dan tampil identik di seluruh situs serta structured data.
- Structured data LocalBusiness (atau HardwareStore jika sesuai) berisi alamat lengkap, koordinat geo, jam buka, nomor telepon, dan areaServed yang diambil dari pengaturan admin.
- Halaman Kontak menampilkan peta, alamat, dan tombol "Petunjuk Arah" yang membuka Google Maps (link biasa, gratis).
- Bagian "Area Layanan Pengiriman" di beranda dan halaman kontak, isinya dikelola dari admin.
- JANGAN membuat banyak halaman per daerah dengan isi yang hampir sama (doorway pages), karena bisa dianggap spam oleh Google.
- Di panduan deploy, sertakan langkah gratis: menghubungkan website ke Google Business Profile dan mendaftarkan sitemap ke Google Search Console.
</seo_lokal>

<keamanan>
Terapkan keamanan mengikuti OWASP Top 10 (gunakan edisi yang kamu ketahui dengan pasti dan sebutkan edisinya). Wajib mencakup:

1. Injection (SQL Injection)
- Semua query lewat Eloquent/Query Builder dengan parameter binding.
- DB::raw, whereRaw, orderByRaw HANYA boleh dengan binding, tidak pernah menyambung input user ke string SQL.
- Kolom sort dan arah urutan di filter katalog wajib divalidasi dengan whitelist, karena nama kolom tidak bisa di-bind.
- Model memakai $fillable yang eksplisit untuk mencegah mass assignment.
- File import Excel/CSV diperlakukan sebagai input tidak tepercaya: validasi setiap kolom, dan cegah CSV/formula injection pada file export (nilai yang diawali =, +, -, @ di-escape).

2. Cross-Site Scripting (XSS)
- Semua output Blade memakai {{ }}. {!! !!} hanya untuk konten rich text dari admin (halaman statis dan artikel) yang sudah disanitasi dengan HTML Purifier (package gratis, contoh mews/purifier) saat disimpan, dengan whitelist tag yang ketat.
- Ringkasan artikel dan meta description dibuat dari teks bersih (strip tag + decode entitas), lalu di-escape saat ditampilkan.
- Data di dalam <script> dan JSON-LD dikeluarkan memakai @json atau Js::from, bukan echo mentah.
- Data dari localStorage (Daftar Penawaran) dianggap tidak tepercaya dan dirender dengan aman (textContent / x-text, bukan innerHTML / x-html).
- Embed peta: admin TIDAK boleh memasukkan kode iframe mentah. Admin hanya mengisi URL embed, divalidasi harus diawali https://www.google.com/maps/embed, lalu iframe dirender oleh template.
- Upload SVG dilarang (SVG bisa membawa script).
- Pasang Content Security Policy yang seketat mungkin tanpa merusak Alpine.js dan Filament. Jelaskan direktif yang dipakai dan alasannya.

3. Broken Access Control
- Panel admin hanya bisa diakses user yang lolos canAccessPanel.
- Setiap resource Filament dilindungi Policy sesuai role (Super Admin / Editor). Editor tidak bisa mengelola user, pengaturan sensitif, redirect, activity log, update harga massal, atau membersihkan cache.
- Uji bahwa akses langsung ke URL admin tanpa izin ditolak (403/redirect), bukan hanya disembunyikan dari menu.

4. Autentikasi dan Sesi
- Rate limit login admin (contoh: 5 percobaan per menit per IP + email).
- Aturan password kuat (Password::defaults dengan panjang minimal, campuran karakter, dan cek uncompromised jika tidak butuh biaya).
- Regenerasi session setelah login, cookie dengan Secure, HttpOnly, SameSite=Lax.
- 2FA opsional HANYA jika didukung gratis oleh versi Filament yang dipakai. Jika tidak yakin, sampaikan, jangan dikarang.

5. Upload File
- Hanya izinkan jpg, jpeg, png, webp untuk gambar, serta xlsx/csv untuk import. Validasi MIME berdasarkan isi file, bukan hanya ekstensi. Batasi ukuran (misal 5 MB).
- Gambar di-re-encode ke WebP saat upload (sekaligus membuang payload tersembunyi dan metadata EXIF).
- Nama file diacak, disimpan di storage, dan eksekusi PHP di folder upload diblokir (sertakan konfigurasi Nginx dan .htaccess).

6. Security Misconfiguration
- Production: APP_DEBUG=false, APP_ENV=production, halaman error kustom tanpa stack trace.
- Document root diarahkan ke folder /public. File .env, .git, dan vendor tidak bisa diakses dari web.
- Middleware security headers: CSP, X-Frame-Options/frame-ancestors (anti clickjacking), X-Content-Type-Options, Referrer-Policy, Permissions-Policy, dan HSTS bila HTTPS aktif.
- Paksa HTTPS di production.
- Redis hanya listen di localhost dan wajib pakai password.

7. Komponen Rentan
- composer.lock dan package-lock.json di-commit.
- Sertakan langkah composer audit dan npm audit di checklist deploy.
- Hanya pakai package yang aktif dirawat.

8. Logging dan Monitoring
- Log percobaan login gagal.
- Activity log admin (siapa mengubah apa dan kapan, termasuk perubahan harga), contoh dengan spatie/laravel-activitylog (MIT).
- Log tidak boleh berisi password, token, atau isi .env.

9. Lain-lain
- CSRF aktif di semua form (bawaan Laravel, jangan dikecualikan tanpa alasan).
- Rate limit endpoint publik yang bisa disalahgunakan: pencarian, validasi Daftar Penawaran, dan pencatatan klik WhatsApp.
- Redirect URL lama hanya boleh menuju path internal situs ini (mencegah open redirect).
- Aplikasi tidak pernah mengambil URL dari input user di sisi server (mencegah SSRF).
- Backup database dan file upload terjadwal secara gratis (contoh spatie/laravel-backup ke storage lokal/server lain).
</keamanan>

<kriteria_selesai>
Proyek dianggap selesai jika:
- Lighthouse mobile untuk Beranda, Katalog, dan Detail Produk: Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 95.
- Core Web Vitals sesuai ambang "Good": LCP < 2,5 detik, CLS < 0,1, INP < 200 ms.
- Halaman katalog dengan cache aktif menjalankan maksimal sekitar 5 query database per request.
- Aplikasi berjalan normal dengan CACHE_STORE=redis maupun CACHE_STORE=file.
- Semua URL lama yang terdata mengarah (301) ke halaman baru yang relevan, tanpa redirect berantai.
- Tidak ada satu pun masalah di daftar PERBAIKI pada audit_situs_lama yang muncul lagi.
- Semua feature test dan security test lulus.
- Tidak ada package atau layanan berbayar yang dipakai.
</kriteria_selesai>

<aturan_kerja>
- Jangan mengarang nama package, method, atau opsi konfigurasi. Jika kamu tidak yakin sebuah API ada di versi yang dipakai, katakan terus terang dan beri alternatif yang kamu yakini.
- Jika kamu punya akses terminal, verifikasi versi package dengan composer/npm dan jalankan test setelah setiap tahap, jangan hanya berasumsi kode berjalan.
- Jika ada kebutuhan yang ambigu, tanyakan dulu. Jangan berasumsi diam-diam. Jika terpaksa berasumsi, tulis asumsinya secara eksplisit.
- Data seeder (produk, harga, testimoni) harus jelas ditandai sebagai data contoh/DUMMY, bukan data asli. Gunakan kategori produk dari konteks_bisnis.
- Kerjakan bertahap. Jangan menulis seluruh aplikasi dalam satu jawaban.
- Tulis kode lengkap per file (bukan potongan "// sisanya sama"), beserta path file-nya.
- Di akhir setiap tahap, lakukan review keamanan singkat atas kode yang baru ditulis dan sebutkan risiko yang masih tersisa.
</aturan_kerja>

<tahapan>
Tahap 1 (sekarang): Pertama, laporkan hasil pendataan situs lama (lihat bagian MIGRASI di audit_situs_lama) atau minta daftar URL jika kamu tidak bisa mengaksesnya. Lalu berikan HANYA rencana: daftar package beserta lisensinya, struktur folder, rancangan skema database (tabel, kolom, tipe, relasi, index), daftar route beserta pemetaan redirect dari URL lama, strategi cache, konsep visual singkat, dan pemetaan singkat tiap poin OWASP ke implementasinya. Lalu BERHENTI dan tunggu persetujuan saya.
Tahap 2: Setup project, migration, model, seeder (data contoh sesuai kategori produk dan data_usaha, ditandai DUMMY).
Tahap 3: Admin panel Filament (termasuk role, policy, artikel, redirect, import/export, update harga massal, dan activity log).
Tahap 4: Halaman publik, fitur WhatsApp, dan Daftar Penawaran.
Tahap 5: Cache, optimasi gambar, SEO + SEO lokal, security headers, dan redirect URL lama.
Tahap 6: Feature test dasar + security test (XSS ter-escape termasuk dari Daftar Penawaran dan ringkasan artikel, input SQL berbahaya di pencarian/filter tidak menyebabkan error atau kebocoran data, Editor ditolak dari halaman khusus Super Admin, upload file non-gambar/PHP/SVG ditolak, rate limit login berfungsi, normalisasi nomor WA benar, redirect lama tidak bisa diarahkan ke domain luar). Lalu panduan deploy untuk VPS (dengan Redis) dan shared hosting (tanpa Redis), checklist migrasi (backup situs lama, cek redirect, cek link rusak, kirim ulang sitemap ke Google Search Console), daftar semua data DUMMY yang wajib diganti, serta checklist sebelum go-live yang dipetakan ke tiap poin OWASP dan kriteria_selesai.
Di akhir setiap tahap, rangkum apa yang sudah dibuat dan apa yang perlu saya cek.
</tahapan>
````

---

## Keputusan Bahri atas assessment (2026-10-19) — MENANG atas prompt asli

**A. Arah**
1. Lokasi riil usaha = **Cisoka** (bukan Cipacung).
2. Sumber data produk = **situs lama** (niagabajacipacung.com).
3. Target hosting = **shared hosting**; setup harus paling sederhana.
4. Pemetaan layanan/kategori: ikuti situs lama; kalau kurang, crawl situs lama.
5. **Import Excel/CSV: tidak dibuat dulu.**
6. **Website statis dulu** (tanpa admin/Laravel).

**B. Bentrok/risiko**
1. Kontras sesuai WCAG AA; Claude bebas merekomendasikan token warna + beri "kejutan" desain.
2. Mode pra-rilis (noindex) selama masih ada data DUMMY: **disetujui**.
3. Testimoni DUMMY disembunyikan/ditandai di production: **disetujui**.
4. Cara ukur kriteria selesai: Claude yang menentukan.
5. Cache: ikut rekomendasi Claude.
6. CSP: setuju.
7. Batas panjang pesan Daftar Penawaran + tombol salin: setuju.
8. Peta Google click-to-load (facade): setuju.
9. **Tidak ada WordPress / PHP lain dulu** → statis murni.
10. Statis dulu.

**C. Kekurangan**
1. **Tanpa Docker** (shared hosting).
2. Self-host font + best practice, "surprise me".
3. Halaman Kebijakan Privasi: boleh.
4. Aset (foto/logo): ambil dari situs lama.
5. Seeder size 7 kategori / ±25 produk / ±80 varian: setuju.
6. Reset password admin manual: diabaikan dulu (belum ada admin).
7. UI Bahasa Indonesia.
8. Statis dulu; konvensi kode standar, **identifier/kode boleh Bahasa Inggris**, UI tetap Indonesia.
9. Backup: manual zip dulu.
10. Retensi log/klik WA & lain-lain: Claude yang atur.
11. Versi stack/2FA dll.: statis dulu (tidak relevan sekarang).

## Catatan tafsir Claude (bukan bagian prompt)

- **Fase 1 (aktif):** website statis, build lokal (Node) → upload hasil `dist/` ke shared hosting. Tanpa Laravel/Filament/Redis/MySQL/Docker.
- **Fase 2 (parkir):** prompt asli Laravel + Filament dipertahankan; dijalankan hanya jika Bahri minta.
- Tahap 1 versi statis = pendataan situs lama + rencana saja, lalu **berhenti menunggu persetujuan** (sesuai prompt asli).
- Repo: ikut repo workspace ini (nama remote "Company-Profile-Static-Website" cocok dengan fase 1). Asumsi, dikonfirmasi saat rencana disetujui.
- Domain final: asumsi **sama** dengan situs lama (`niagabajacipacung.com`); belum dikonfirmasi.
