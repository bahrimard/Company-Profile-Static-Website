// Satu sumber data untuk semua tipe quotation (A.1, A.2, B.1, B.2).
// Ubah harga/isi DI SINI saja, lalu jalankan: powershell -File quotation/src/build-pdf.ps1
// Harga dalam Rupiah (angka bulat, tanpa titik).

export const meta = {
  number: "QUO/INB/2026/10/001",
  date: "24 Oktober 2026",
  validUntil: "23 November 2026",
  client: { name: "PT. Inti Niaga Baja", address: "Cisoka, Kabupaten Tangerang, Banten" },
  from: { name: "Mardiansyah Bahri", contact: "[No. WhatsApp] · [Email]" },
};

export const types = {
  A1: { code: "A.1", track: "A", detail: true, title: "Website Company Profile & Katalog Produk", subtitle: "Rincian lengkap per halaman & per fitur" },
  A2: { code: "A.2", track: "A", detail: false, title: "Website Company Profile & Katalog Produk", subtitle: "Ringkasan per halaman" },
  B1: { code: "B.1", track: "B", detail: true, title: "Website Company Profile & Katalog + Panel Admin", subtitle: "Rincian lengkap per halaman, fitur & modul admin" },
  B2: { code: "B.2", track: "B", detail: false, title: "Website Company Profile & Katalog + Panel Admin", subtitle: "Ringkasan per halaman & modul admin" },
  C1: { code: "C.1", track: "C", detail: true, title: "Website Company Profile & Katalog + Panel Admin Hemat (PHP)", subtitle: "Rincian lengkap — cukup shared hosting, tanpa VPS" },
  C2: { code: "C.2", track: "C", detail: false, title: "Website Company Profile & Katalog + Panel Admin Hemat (PHP)", subtitle: "Ringkasan — cukup shared hosting, tanpa VPS" },
};

export const intro = {
  A: "Website statis (tanpa database — cepat, aman, murah di-hosting) dengan order via WhatsApp, total <b>49 halaman</b>: 10 halaman utama, 28 halaman detail produk (79 varian ukuran/harga), 7 halaman kategori, dan 4 artikel. Hasil terukur: <b>Lighthouse mobile 100/100/100/100</b>, 84 tes otomatis lulus. Perubahan konten (harga, produk) dilakukan oleh developer.",
  B: "Website dinamis dengan <b>panel admin</b> (Laravel + Filament): tampilan & fitur publik sama dengan versi statis (49 halaman, order via WhatsApp), tetapi seluruh konten — produk, varian, harga, artikel, banner, galeri, testimoni, pengaturan — <b>dikelola sendiri oleh tim klien</b> lewat panel admin tanpa menyentuh kode. Ditambah statistik klik WhatsApp, import/export Excel, dan update harga massal.",
  C: "Website dinamis <b>berbasis PHP + MySQL</b> dengan <b>panel admin ringan</b> yang cukup berjalan di <b>shared hosting biasa</b> (tanpa VPS) — biaya server jauh lebih hemat. Tampilan & fitur publik sama dengan versi statis (49 halaman, order via WhatsApp); produk, harga, artikel, dan pengaturan dikelola sendiri oleh tim klien. Dibanding Tipe B: tampilan admin lebih sederhana dan beberapa fitur lanjutan disederhanakan.",
};

// Tech stack. Tipe A = versi persis yang dipakai project (package.json). Tipe B = belum dibangun:
// versi Laravel/Filament dipastikan dari dokumentasi resmi saat mulai (jangan menebak).
// Kolom: [lapisan, teknologi, keterangan untuk klien]
export const techStack = {
  A: [
    ["Generator situs", "Eleventy 3.1 (static site generator)", "Semua halaman dibuat jadi file HTML siap pakai — sangat cepat dan tidak bisa dibobol lewat database."],
    ["Tampilan", "HTML5 + Tailwind CSS 4.3, font Inter & Barlow Condensed (di-host sendiri)", "Responsif di HP, tablet, desktop; tanpa ketergantungan font/CDN pihak ketiga."],
    ["Interaksi", "JavaScript modern (vanilla, dibundel esbuild 0.28)", "Filter katalog, daftar penawaran, kalkulator, cek area — ringan, tanpa framework berat."],
    ["Konten", "Data JSON + Markdown (markdown-it, sanitize-html)", "Produk, harga, artikel tersimpan rapi dan aman dari kode berbahaya."],
    ["Gambar", "sharp 0.35 → WebP responsif", "Foto otomatis diperkecil & dikompres; metadata lokasi (GPS) dihapus."],
    ["Server produksi", "Shared hosting Apache/LiteSpeed + <code>.htaccess</code>", "HTTPS paksa, header keamanan, CSP ketat, cache aset, redirect URL lama."],
    ["Pengembangan & uji", "Docker (Node.js 24), node:test, Lighthouse", "Lingkungan kerja konsisten; 84 tes otomatis; skor kualitas terukur."],
    ["Integrasi", "WhatsApp (wa.me), Google Maps embed, Google Search Console", "Order langsung ke WhatsApp sales; peta dimuat hanya saat diklik."],
  ],
  B: [
    ["Backend", "PHP 8 + Laravel (versi LTS/stabil terbaru saat pengerjaan)", "Framework PHP paling populer, aman, dan mudah dirawat developer lain."],
    ["Panel admin", "Filament (versi stabil yang kompatibel)", "Panel admin modern berbasis web, bisa dipakai dari laptop maupun HP."],
    ["Database & cache", "MySQL 8 + Redis (fallback cache file)", "Data produk & harga tersimpan aman; halaman tetap cepat lewat cache."],
    ["Tampilan publik", "Blade + Tailwind CSS 4, JavaScript vanilla", "Desain & fitur sama dengan versi statis (katalog, daftar penawaran, kalkulator)."],
    ["Gambar", "Intervention Image → WebP beberapa ukuran", "Foto yang diunggah admin otomatis diperkecil & dikompres."],
    ["Keamanan", "Role & policy Laravel, HTML Purifier, activity log (spatie/laravel-activitylog), rate limit login", "Hak akses per peran, konten aman dari skrip berbahaya, riwayat perubahan tercatat."],
    ["Server produksi", "VPS Linux (Ubuntu LTS), Nginx/Apache, SSL Let's Encrypt, cron & backup terjadwal", "Server khusus untuk website dinamis; backup otomatis."],
    ["Pengembangan & uji", "Docker, PHPUnit/Pest, Lighthouse", "Lingkungan kerja konsisten; tes fitur & keamanan."],
    ["Integrasi", "WhatsApp (wa.me), Google Maps embed, Google Search Console", "Order langsung ke WhatsApp sales; statistik klik WA di dashboard."],
  ],
  C: [
    ["Backend", "PHP 8 + MySQL/MariaDB, struktur MVC sederhana (PDO, Composer)", "Berjalan di hampir semua shared hosting Indonesia; murah dan mudah dirawat."],
    ["Panel admin", "Halaman admin PHP server-rendered + Tailwind CSS", "Ringan, bisa dipakai dari laptop maupun HP, tanpa server khusus."],
    ["Tampilan publik", "Template PHP + Tailwind CSS 4, JavaScript vanilla", "Desain & fitur sama dengan versi statis (katalog, daftar penawaran, kalkulator)."],
    ["Cache & kecepatan", "Cache file + aset terkompresi", "Halaman tetap cepat walau di shared hosting."],
    ["Gambar", "Ekstensi GD/Imagick hosting → WebP", "Foto yang diunggah otomatis diperkecil & dikompres."],
    ["Keamanan", "Prepared statement (PDO), token CSRF, password_hash, HTML Purifier, rate limit login, header keamanan", "Aman dari serangan umum (SQL injection, XSS) sesuai panduan OWASP."],
    ["Server produksi", "Shared hosting cPanel (PHP 8 + MySQL), SSL gratis, cron cPanel untuk backup", "Tidak perlu VPS — cukup paket hosting & domain biasa."],
    ["Pengembangan & uji", "Docker (PHP + MySQL), PHPUnit, Lighthouse", "Lingkungan kerja konsisten; tes fitur & keamanan."],
    ["Integrasi", "WhatsApp (wa.me), Google Maps embed, Google Search Console", "Order langsung ke WhatsApp sales; statistik klik WA di dashboard."],
  ],
  note: "Seluruh teknologi gratis/open source — tidak ada biaya lisensi bulanan.",
};

export const foundation = {
  title: "Fondasi (berlaku untuk seluruh situs)",
  items: [
    { code: "F1", name: "Analisis kebutuhan & audit situs lama (struktur URL, SEO, konten)", price: 500000 },
    { code: "F2", name: "Desain UI & design system (warna, tipografi, ikon penampang profil baja, ilustrasi cover artikel)", price: 1250000 },
    { code: "F3", name: "Komponen global: header & menu responsif, footer, breadcrumb, CTA, tombol WhatsApp melayang", price: 750000 },
    { code: "F4", name: "Setup proyek & optimasi gambar (WebP responsif, hapus metadata EXIF/GPS)", price: 500000 },
  ],
};

// layout: "main" = desktop + gambar kecil di kanan, "2" = dua kolom, "1" = satu gambar
export const pages = [
  {
    code: "P1", name: "Beranda", count: "1 halaman",
    desc: "Halaman utama yang memperkenalkan toko, kategori, produk unggulan, dan mengarahkan pengunjung untuk pesan lewat WhatsApp.",
    layout: "main",
    shots: [["p01-beranda", "Desktop"], ["p01-beranda-mobile", "Mobile (390 px)"]],
    feats: [["p01-kategori", "Section kategori produk"], ["p01-cek-area", "Cek area layanan — hasil untuk kecamatan Tigaraksa"], ["p01-unggulan", "Produk unggulan"], ["p01-layanan", "Layanan & keunggulan"], ["p01-testimoni", "Testimoni pelanggan"]],
    features: [
      ["Layout halaman + hero & tombol CTA WhatsApp", 500000],
      ["Section kategori produk", 100000],
      ["Produk unggulan (otomatis dari data produk)", 150000],
      ["Section layanan & keunggulan", 100000],
      ["Testimoni pelanggan", 100000],
      ["Cuplikan galeri", 75000],
      ["Cek area layanan pengiriman (interaktif, pesan WA otomatis)", 300000],
      ["Artikel terbaru (otomatis)", 75000],
    ],
  },
  {
    code: "P2", name: "Katalog Produk", count: "1 halaman",
    desc: "Daftar seluruh produk per kategori, lengkap dengan pencarian dan filter supaya pembeli cepat menemukan material.",
    layout: "2",
    shots: [["p02-katalog", "Tampilan awal katalog"], ["p02-katalog-filter", "Pencarian \"hollow\" — hasil tersaring real-time"]],
    features: [
      ["Layout halaman katalog per kategori", 300000],
      ["Pencarian & filter kategori real-time", 450000],
      ["Navigasi halaman (pagination)", 150000],
      ["Kartu produk (harga mulai, status stok)", 150000],
    ],
  },
  {
    code: "P3", name: "Detail Produk", count: "template, 28 halaman",
    desc: "Satu halaman per produk berisi tabel ukuran, berat, harga, dan stok, dengan tombol pesan WhatsApp per ukuran.",
    layout: "2",
    shots: [["p03-produk", "Halaman detail produk"], ["p03-varian", "Tabel varian: jumlah, pesan WA, tambah ke daftar"]],
    features: [
      ["Template halaman detail produk", 450000],
      ["Tabel varian: ukuran, berat, harga, stok", 300000],
      ["Input jumlah + order WhatsApp otomatis per varian", 300000],
      ["Tombol \"Tambah ke Daftar Penawaran\"", 150000],
      ["Produk terkait", 100000],
      ["Foto produk / placeholder ilustrasi", 100000],
      ["Input data 28 produk & 79 varian (@ 20.000 / produk)", 560000],
    ],
  },
  {
    code: "P4", name: "Halaman Kategori", count: "template, 7 halaman",
    desc: "Satu halaman per kategori (baja profil, besi beton, pipa & hollow, baja ringan, atap, aksesoris, las).",
    layout: "1",
    shots: [["p04-kategori", "Contoh: kategori Pipa & Besi Hollow"]],
    features: [
      ["Template halaman kategori + daftar produk", 300000],
      ["Navigasi \"Kategori lain\"", 75000],
    ],
  },
  {
    code: "P5", name: "Daftar Penawaran / Request for Quotation", count: "1 halaman",
    desc: "Pembeli mengumpulkan banyak produk sekaligus, lalu mengirim seluruh daftar ke WhatsApp dalam satu pesan rapi.",
    layout: "1",
    shots: [["p05-penawaran-isi", "Daftar berisi 4 item dari 2 produk — siap dikirim ke WhatsApp, disalin, atau dicetak"]],
    features: [
      ["Layout halaman", 300000],
      ["Daftar tersimpan di browser: ubah jumlah, hapus item, batas item", 450000],
      ["Kirim seluruh daftar ke WhatsApp (pesan terformat)", 300000],
      ["Versi cetak (print)", 100000],
    ],
  },
  {
    code: "P6", name: "Kalkulator Berat Material", count: "1 halaman",
    desc: "Menghitung perkiraan berat besi beton, hollow, pipa, dan plat, lalu hasilnya bisa langsung dikirim untuk minta penawaran.",
    layout: "1",
    shots: [["p06-kalkulator-hasil", "Contoh hitung: hollow 40 × 40 × 1,2 mm, 6 m, 20 batang → 175,44 kg"]],
    features: [
      ["Layout halaman + penjelasan rumus", 300000],
      ["Kalkulator 4 bentuk: plat, besi beton, pipa, besi hollow", 700000],
      ["Kirim hasil hitungan ke WhatsApp", 100000],
    ],
  },
  {
    code: "P7", name: "Tentang Kami", count: "1 halaman",
    desc: "Profil perusahaan, misi, layanan, legalitas, dan fakta singkat untuk membangun kepercayaan.",
    layout: "1", small: true,
    shots: [["p07-tentang", "Tentang Kami"]],
    features: [["Profil perusahaan, misi, layanan & produk, legalitas, fakta singkat", 450000]],
  },
  {
    code: "P8", name: "Galeri", count: "1 halaman",
    desc: "Foto toko, pengiriman, dan proyek, dikelompokkan per kategori.",
    layout: "1", small: true, samePage: true,
    shots: [["p08-galeri", "Galeri"]],
    features: [
      ["Layout galeri foto", 300000],
      ["Pengelompokan per kategori (toko, pengiriman, proyek)", 75000],
    ],
  },
  {
    code: "P9", name: "Kontak", count: "1 halaman",
    desc: "Alamat, jam operasional, kontak, peta lokasi, dan cek area pengiriman.",
    layout: "main",
    shots: [["p09-kontak", "Halaman kontak"], ["p09-peta", "Peta \"klik untuk memuat\""]],
    features: [
      ["Alamat, jam operasional, kontak, media sosial", 300000],
      ["Peta Google \"klik untuk memuat\" (lebih cepat & ramah privasi)", 200000],
      ["Cek area layanan (komponen dipakai ulang dari Beranda)", 75000],
    ],
  },
  {
    code: "P10", name: "Artikel", count: "1 daftar + 4 artikel",
    desc: "Daftar artikel dan halaman artikel untuk SEO; 4 artikel dari situs lama dipindahkan dengan tanggal terbit asli.",
    layout: "2",
    shots: [["p10-artikel", "Daftar artikel"], ["p10-artikel-detail", "Halaman artikel (hasil migrasi)"]],
    features: [
      ["Halaman daftar artikel", 250000],
      ["Template halaman artikel", 250000],
      ["Migrasi 4 artikel lama, tanggal terbit dipertahankan (@ 75.000)", 300000],
    ],
  },
  {
    code: "P11", name: "Kebijakan Privasi", count: "1 halaman",
    desc: "Penjelasan data yang dipakai website (WhatsApp, cookie, peta, daftar penawaran).",
    layout: "1", small: true,
    shots: [["p11-privasi", "Kebijakan Privasi"]],
    features: [["Halaman kebijakan privasi (WhatsApp, cookie, peta, daftar penawaran)", 250000]],
  },
  {
    code: "P12", name: "Halaman 404 Kustom", count: "1 halaman",
    desc: "Halaman \"tidak ditemukan\" yang tetap mengarahkan pengunjung ke kategori dan WhatsApp.",
    layout: "1", small: true, samePage: true,
    shots: [["p12-404", "Halaman 404"]],
    features: [["Halaman \"tidak ditemukan\" + jalan pintas ke kategori & WhatsApp", 150000]],
  },
];

export const technical = {
  title: "Teknis, Kualitas & Go-Live",
  desc: "SEO, keamanan, kecepatan, pengujian, dokumentasi, dan peluncuran website.",
  items: [
    { code: "T1", name: "SEO teknis: meta tag, Open Graph + gambar share, data terstruktur (JSON-LD), sitemap, robots", price: 750000 },
    { code: "T2", name: "Migrasi dari situs lama: redirect 301 URL lama agar peringkat Google tidak hilang", price: 400000 },
    { code: "T3", name: "Keamanan & performa: HTTPS paksa, header keamanan, CSP, cache aset, target Lighthouse 100", price: 750000 },
    { code: "T4", name: "Quality assurance: tes otomatis, aksesibilitas (kontras WCAG), uji di HP & desktop", price: 500000 },
    { code: "T5", name: "Dokumentasi: panduan isi konten, panduan deploy, checklist go-live", price: 350000 },
    { code: "T6", name: "Deploy & go-live: upload, SSL, verifikasi, Google Search Console, Google Business Profile", price: 500000 },
  ],
};

// ---- Khusus tipe B (panel admin) ----
export const backend = {
  title: "Backend & Konversi ke Website Dinamis",
  desc: "Mengubah website statis menjadi website berbasis database supaya semua isinya bisa dikelola dari panel admin.",
  items: [
    { code: "D1", name: "Setup Laravel + Filament + database MySQL, struktur data (kategori, produk, varian, gambar, artikel, halaman, pengaturan), migrasi data dari versi statis", price: 2000000 },
    { code: "D2", name: "Konversi seluruh halaman publik ke template dinamis, cache cepat + pembaruan otomatis saat data diubah, SEO dinamis (sitemap, JSON-LD)", price: 2500000 },
  ],
};

export const admin = {
  title: "Panel Admin (Backoffice)",
  desc: "Panel admin berbasis web (Filament) untuk pemilik dan staf. Dibangun setelah penawaran disetujui; demo panel diberikan saat pengerjaan.",
  modules: [
    { code: "M1", name: "Login & Hak Akses", price: 1250000, features: ["Login admin terpisah", "Peran Super Admin & Editor", "Pembatasan akses per menu", "Pembatasan percobaan login"] },
    { code: "M2", name: "Dashboard", price: 1250000, features: ["Total produk", "Klik WhatsApp harian/mingguan", "Produk paling banyak diklik", "Peringatan harga belum diperbarui > 30 hari"] },
    { code: "M3", name: "Produk, Varian & Kategori", price: 2000000, features: ["Tambah/ubah/hapus produk, varian (ukuran, harga, stok), kategori", "Upload banyak foto (otomatis WebP)", "Urutan drag & drop", "Duplikat produk"] },
    { code: "M4", name: "Import/Export Excel", price: 1250000, features: ["Import & export produk + varian (Excel/CSV)", "Validasi per baris + laporan baris gagal"] },
    { code: "M5", name: "Update Harga Massal", price: 750000, features: ["Naik/turunkan harga satu kategori sekian persen", "Pratinjau & konfirmasi sebelum disimpan"] },
    { code: "M6", name: "Artikel", price: 1000000, features: ["Editor teks (rich text) yang aman", "Gambar utama, ringkasan, tanggal terbit", "Status draf/terbit", "Meta SEO per artikel"] },
    { code: "M7", name: "Konten Beranda & Halaman", price: 1250000, features: ["Banner/hero beranda", "Layanan, galeri proyek, testimoni", "Halaman statis (Tentang Kami, dll.)"] },
    { code: "M8", name: "Pengaturan Situs", price: 1000000, features: ["Nama usaha, logo, alamat, jam operasional", "Area layanan, koordinat & peta", "Nomor WhatsApp (dengan opsi rotasi beberapa sales) & template pesan", "Media sosial, meta SEO default"] },
    { code: "M9", name: "Statistik Klik WhatsApp", price: 750000, features: ["Pencatatan setiap klik tombol WA per produk/varian/sumber", "Tanpa menyimpan data pribadi pengunjung"] },
    { code: "M10", name: "Redirect URL", price: 400000, features: ["Kelola pengalihan URL lama → baru dari admin"] },
    { code: "M11", name: "User, Activity Log & Cache", price: 1000000, features: ["Kelola akun admin", "Riwayat perubahan (siapa mengubah apa & kapan, termasuk harga)", "Tombol bersihkan cache"] },
  ],
};

export const backendTech = {
  title: "Keamanan, Operasional & Pelatihan (tambahan untuk panel admin)",
  desc: "Pengamanan server & admin, backup, panduan pemakaian, dan peluncuran di server.",
  items: [
    { code: "X1", name: "Keamanan backend (standar OWASP: sanitasi konten, validasi upload, proteksi CSRF) + tes fitur & keamanan", price: 1250000 },
    { code: "X2", name: "Backup database & file terjadwal + uji pemulihan", price: 500000 },
    { code: "X3", name: "Manual operator admin (Bahasa Indonesia, bertangkapan layar) + pelatihan 1 sesi online", price: 1000000 },
    { code: "X4", name: "Deploy ke server VPS (web server, PHP, database, SSL, cron, firewall)", price: 750000 },
  ],
};

// ---- Khusus tipe C (panel admin PHP ringan, cukup shared hosting) ----
export const backendC = {
  title: "Backend PHP & Konversi ke Website Dinamis",
  desc: "Mengubah website statis menjadi website PHP + MySQL yang berjalan di shared hosting biasa (tanpa VPS).",
  items: [
    { code: "D1", name: "Setup PHP 8 + MySQL di struktur MVC sederhana, struktur data (kategori, produk, varian, gambar, artikel, halaman, pengaturan), migrasi data dari versi statis", price: 1250000 },
    { code: "D2", name: "Konversi seluruh halaman publik ke template PHP, cache file + pembaruan otomatis saat data diubah, SEO dinamis (sitemap, JSON-LD)", price: 1750000 },
  ],
};

export const adminC = {
  title: "Panel Admin Ringan (Backoffice)",
  desc: "Panel admin PHP yang ringan dan hemat, cukup di shared hosting. Fitur inti sama dengan Tipe B, tampilan lebih sederhana. Dibangun setelah penawaran disetujui; demo panel diberikan saat pengerjaan.",
  modules: [
    { code: "M1", name: "Login & Hak Akses", price: 750000, features: ["Login admin (sesi aman, sandi terenkripsi)", "Peran Admin & Editor", "Pembatasan percobaan login"] },
    { code: "M2", name: "Dashboard Ringkas", price: 500000, features: ["Total produk", "Klik WhatsApp mingguan", "Peringatan harga belum diperbarui > 30 hari"] },
    { code: "M3", name: "Produk, Varian & Kategori", price: 1500000, features: ["Tambah/ubah/hapus produk, varian (ukuran, harga, stok), kategori", "Upload foto (otomatis WebP)", "Atur urutan"] },
    { code: "M4", name: "Import/Export CSV", price: 750000, features: ["Import & export produk + varian (CSV, bisa dibuka di Excel)", "Validasi per baris"] },
    { code: "M5", name: "Update Harga Massal", price: 500000, features: ["Naik/turunkan harga satu kategori sekian persen", "Konfirmasi sebelum disimpan"] },
    { code: "M6", name: "Artikel", price: 750000, features: ["Editor teks yang aman", "Gambar utama, status draf/terbit", "Meta SEO per artikel"] },
    { code: "M7", name: "Konten Beranda & Halaman", price: 750000, features: ["Banner beranda", "Layanan, galeri, testimoni", "Halaman Tentang Kami"] },
    { code: "M8", name: "Pengaturan Situs", price: 600000, features: ["Nama usaha, logo, alamat, jam operasional", "Area layanan & peta", "Nomor WhatsApp & template pesan", "Media sosial, SEO default"] },
    { code: "M9", name: "Statistik Klik WhatsApp", price: 500000, features: ["Pencatatan klik tombol WA per produk/sumber", "Tanpa data pribadi pengunjung"] },
    { code: "M10", name: "User & Riwayat Perubahan", price: 600000, features: ["Kelola akun admin", "Riwayat perubahan (termasuk harga)"] },
  ],
};

export const backendTechC = {
  title: "Keamanan, Operasional & Pelatihan (tambahan untuk panel admin)",
  desc: "Pengamanan admin, backup, panduan pemakaian, dan peluncuran di shared hosting.",
  items: [
    { code: "X1", name: "Keamanan (standar OWASP: query aman/PDO, proteksi CSRF & XSS, validasi upload, header keamanan) + tes fitur & keamanan", price: 1000000 },
    { code: "X2", name: "Backup database & file terjadwal (cron cPanel) + uji pemulihan", price: 300000 },
    { code: "X3", name: "Manual operator admin (Bahasa Indonesia, bertangkapan layar) + pelatihan 1 sesi online", price: 750000 },
    { code: "X4", name: "Deploy ke shared hosting (database, SSL, cron)", price: 300000 },
  ],
};

export const discount = { A: 885000, B: 2785000, C: 3435000 };

export const hosting = {
  A: {
    exclude: [
      "Domain & hosting disediakan dan dibayar langsung oleh klien.",
      "Minimum: shared hosting Apache/LiteSpeed dengan dukungan <code>.htaccess</code>, SSL gratis, ruang ≥ 1 GB. Tanpa database/PHP.",
      "Deploy ke hosting klien sudah termasuk (T6), dengan akses cPanel/FTP dari klien.",
    ],
    include: [
      ["Shared hosting 1 tahun (SSL gratis)", 600000],
      ["Domain <code>.com</code> 1 tahun*", 200000],
      ["Setup hosting, DNS, SSL & 1 email bisnis", 200000],
      ["Backup berkala & pemantauan uptime 1 tahun", 400000],
    ],
    includeNotes: [
      "Perpanjangan mulai tahun ke-2: <b>Rp 1.200.000 / tahun</b>.",
      "*Domain <code>.co.id</code>: + Rp 150.000 (butuh dokumen legal). Bila domain lama dipakai, biaya domain tidak dikenakan.",
      "Domain didaftarkan atas nama perusahaan klien.",
    ],
  },
  B: {
    exclude: [
      "Server & domain disediakan dan dibayar langsung oleh klien.",
      "Disarankan VPS ≥ 2 vCPU / 4 GB RAM, Ubuntu LTS, akses SSH. Alternatif: hosting dengan PHP 8 + MySQL (tanpa Redis, performa sedikit di bawah VPS).",
      "Instalasi & deploy ke server klien sudah termasuk (X4).",
    ],
    include: [
      ["VPS 2 vCPU / 4 GB RAM, 1 tahun", 3000000],
      ["Domain <code>.com</code> 1 tahun*", 200000],
      ["Setup server, DNS, SSL & 1 email bisnis", 500000],
      ["Backup harian off-site, pemantauan uptime & update keamanan server 1 tahun", 1800000],
    ],
    includeNotes: [
      "Perpanjangan mulai tahun ke-2: <b>Rp 5.000.000 / tahun</b>.",
      "*Domain <code>.co.id</code>: + Rp 150.000 (butuh dokumen legal). Bila domain lama dipakai, biaya domain tidak dikenakan.",
      "Server & domain didaftarkan atas nama perusahaan klien.",
    ],
  },
  C: {
    exclude: [
      "Domain & hosting disediakan dan dibayar langsung oleh klien.",
      "Minimum: shared hosting cPanel dengan PHP 8.2+, MySQL/MariaDB, ekstensi GD/Imagick, cron, SSL gratis, ruang ≥ 2 GB. <b>Tidak perlu VPS.</b>",
      "Instalasi & deploy ke hosting klien sudah termasuk (X4).",
    ],
    include: [
      ["Shared hosting PHP + MySQL 1 tahun (SSL gratis)", 900000],
      ["Domain <code>.com</code> 1 tahun*", 200000],
      ["Setup hosting, database, DNS, SSL & 1 email bisnis", 300000],
      ["Backup berkala & pemantauan uptime 1 tahun", 400000],
    ],
    includeNotes: [
      "Perpanjangan mulai tahun ke-2: <b>Rp 1.500.000 / tahun</b>.",
      "*Domain <code>.co.id</code>: + Rp 150.000 (butuh dokumen legal). Bila domain lama dipakai, biaya domain tidak dikenakan.",
      "Hosting & domain didaftarkan atas nama perusahaan klien.",
    ],
  },
};

export const addons = {
  A: [
    ["Maintenance konten bulanan (s.d. 10 perubahan harga/produk/teks per bulan)", "500.000 / bulan"],
    ["Tambah produk baru (data + halaman otomatis)", "20.000 / produk"],
    ["Artikel baru (dari naskah klien)", "150.000 / artikel"],
    ["Artikel baru termasuk penulisan SEO (± 800 kata)", "300.000 / artikel"],
    ["Upgrade ke panel admin (Tipe B/C) di kemudian hari", "sesuai penawaran B/C"],
  ],
  B: [
    ["Dukungan teknis bulanan (bantuan operator, perbaikan kecil, update sistem)", "750.000 / bulan"],
    ["Input data produk oleh kami (bila tidak diinput sendiri)", "20.000 / produk"],
    ["Artikel baru termasuk penulisan SEO (± 800 kata)", "300.000 / artikel"],
    ["Pelatihan tambahan (per sesi online, 2 jam)", "500.000 / sesi"],
  ],
};

export const exclusions = {
  A: [
    "Foto produk/toko profesional dan desain logo vektor (logo disediakan klien).",
    "Penulisan konten (copywriting) di luar teks yang sudah disiapkan; data produk, harga, dan alamat disediakan klien.",
    "Panel admin / backoffice (tersedia sebagai penawaran Tipe B dan Tipe C).",
    "Iklan berbayar (Google Ads, Meta Ads) dan biaya pihak ketiga lain.",
    "Pajak (PPN/PPh), bila berlaku.",
  ],
  B: [
    "Foto produk/toko profesional dan desain logo vektor (logo disediakan klien).",
    "Penulisan konten (copywriting) di luar teks yang sudah disiapkan; data produk, harga, dan alamat disediakan klien.",
    "Toko online (checkout/pembayaran), akun pelanggan, dan multi-bahasa.",
    "Iklan berbayar (Google Ads, Meta Ads) dan biaya pihak ketiga lain.",
    "Pajak (PPN/PPh), bila berlaku.",
  ],
};

export const terms = {
  A: [
    "<b>Pembayaran:</b> 50% uang muka saat persetujuan, 50% pelunasan saat website siap go-live (sebelum serah terima akses).",
    "<b>Waktu pengerjaan:</b> ± 3–4 minggu sejak uang muka diterima <b>dan</b> data (produk, harga, alamat, logo, foto) lengkap dari klien.",
    "<b>Revisi:</b> 2 putaran revisi desain/konten tanpa biaya tambahan; revisi berikutnya atau perubahan ruang lingkup dihitung terpisah.",
    "<b>Garansi:</b> perbaikan bug gratis selama 30 hari setelah go-live.",
    "<b>Kepemilikan:</b> setelah lunas, kode sumber dan seluruh file website menjadi milik klien.",
    "Penawaran ini berlaku 30 hari sejak tanggal penawaran.",
  ],
  B: [
    "<b>Pembayaran:</b> 40% uang muka saat persetujuan, 30% saat demo panel admin, 30% pelunasan saat website siap go-live (sebelum serah terima akses).",
    "<b>Waktu pengerjaan:</b> ± 8–10 minggu sejak uang muka diterima <b>dan</b> data (produk, harga, alamat, logo, foto) lengkap dari klien.",
    "<b>Revisi:</b> 2 putaran revisi desain/konten dan 1 putaran revisi alur panel admin tanpa biaya tambahan; perubahan ruang lingkup dihitung terpisah.",
    "<b>Garansi:</b> perbaikan bug gratis selama 60 hari setelah go-live.",
    "<b>Kepemilikan:</b> setelah lunas, kode sumber, database, dan seluruh file website menjadi milik klien.",
    "Penawaran ini berlaku 30 hari sejak tanggal penawaran.",
  ],
};

// ---- Tipe C: add-on, pengecualian, syarat ----
addons.C = [
  ["Dukungan teknis bulanan (bantuan operator, perbaikan kecil, update keamanan)", "500.000 / bulan"],
  ["Input data produk oleh kami (bila tidak diinput sendiri)", "20.000 / produk"],
  ["Artikel baru termasuk penulisan SEO (± 800 kata)", "300.000 / artikel"],
  ["Pelatihan tambahan (per sesi online, 2 jam)", "400.000 / sesi"],
  ["Upgrade ke Tipe B (Laravel + Filament, VPS) di kemudian hari", "sesuai penawaran B"],
];

exclusions.C = [
  "Foto produk/toko profesional dan desain logo vektor (logo disediakan klien).",
  "Penulisan konten (copywriting) di luar teks yang sudah disiapkan; data produk, harga, dan alamat disediakan klien.",
  "Fitur lanjutan Tipe B: import Excel (.xlsx), drag & drop urutan, duplikat produk, rotasi beberapa nomor WhatsApp, kelola redirect dari admin, cache Redis.",
  "Toko online (checkout/pembayaran), akun pelanggan, dan multi-bahasa.",
  "Pajak (PPN/PPh), bila berlaku.",
];

terms.C = [
  "<b>Pembayaran:</b> 50% uang muka saat persetujuan, 25% saat demo panel admin, 25% pelunasan saat website siap go-live (sebelum serah terima akses).",
  "<b>Waktu pengerjaan:</b> ± 6–8 minggu sejak uang muka diterima <b>dan</b> data (produk, harga, alamat, logo, foto) lengkap dari klien.",
  "<b>Revisi:</b> 2 putaran revisi desain/konten dan 1 putaran revisi alur panel admin tanpa biaya tambahan; perubahan ruang lingkup dihitung terpisah.",
  "<b>Garansi:</b> perbaikan bug gratis selama 60 hari setelah go-live.",
  "<b>Kepemilikan:</b> setelah lunas, kode sumber, database, dan seluruh file website menjadi milik klien.",
  "Penawaran ini berlaku 30 hari sejak tanggal penawaran.",
];
