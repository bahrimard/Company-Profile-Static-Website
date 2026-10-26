# DECISIONS — Log Keputusan

> Satu keputusan per entri, terbaru di atas. Kerangka lengkap: `templates/adr.md`.
> Status: `PROPOSED` · `ACCEPTED` · `SUPERSEDED` · `REJECTED`

| ID | Tanggal | Judul | Status |
|---|---|---|---|
| D-024 | 2026-10-26 | Restyle situs: Arah 1 "Terang & Modern" + kategori bernomor & lembar ukuran dari Arah 2; ilustrasi produk SVG sebagai pengganti foto; bar aksi HP menggantikan tombol WA melayang | ACCEPTED |
| D-023 | 2026-10-25 | Branch tidak pernah dihapus (lokal/remote, termasuk setelah merge PR/MR) kecuali Bahri meminta + konfirmasi ulang "ya" | ACCEPTED |
| D-022 | 2026-10-25 | Repo dinamis = workspace per project, banyak model per project statis (`models/mN-<pola>/`), repo statis dipasang sebagai git submodule `upstream/static/` | ACCEPTED |
| D-021 | 2026-10-25 | Konvensi git per project: branch `<jenis>-<kode>/<deskripsi>`, commit `<type>(<kode>): …`, tag `<kode>-v<semver>`; handoff per project di `handoff/NNN-slug-<tujuan>/` | ACCEPTED |
| D-020 | 2026-10-25 | Versi dinamis 001 dibuat di **repo baru** (bukan fork); bahan dibawa lewat paket `handoff/001-inti-niaga-baja-dynamic/` | ACCEPTED |
| D-019 | 2026-10-24 | Demo publik di Cloudflare Pages (bukan GitHub Pages/Vercel); `_headers`/`_redirects` diturunkan dari `.htaccess`; demo noindex + robots Allow | ACCEPTED |
| D-018 | 2026-10-24 | Arsitektur admin terpisah berbasis REST API (permintaan Bahri) vs Filament (D-016) — opsi & default diajukan | PROPOSED |
| D-017 | 2026-10-24 | Quotation 3 jalur (A statis, B Laravel+Filament VPS, C PHP shared hosting) × 2 tingkat detail, dari satu sumber data | ACCEPTED |
| D-016 | 2026-10-20 | Arah backoffice: Laravel + Filament di VPS (bukan WordPress); restyle dulu; go-live statis tetap lebih dulu | ACCEPTED |
| D-015 | 2026-10-20 | Alat rilis (zip/verify-live) + tes tidak bergantung pada status data contoh | ACCEPTED |
| D-014 | 2026-10-20 | Redirect URL lama: dihasilkan untuk situs baru DAN file terpisah untuk situs lama (domain beda) | ACCEPTED |
| D-013 | 2026-10-20 | Aset ber-hash (esbuild + Tailwind + sharp), CSP ketat, `.htaccess` dihasilkan dari template | ACCEPTED |
| D-012 | 2026-10-20 | Katalog: filter sisi-klien, pencarian nama saja, pagination 24/halaman pada hasil filter | ACCEPTED |
| D-011 | 2026-10-20 | Gambar artikel = ilustrasi SVG penampang baja; foto AI (Gemini) tidak dipakai | ACCEPTED |
| D-010 | 2026-10-19 | Foto sumber situs lama tidak di-commit; foto AI/merek pihak lain ditandai (`images.json`) | ACCEPTED |
| D-009 | 2026-10-19 | Tailwind dipin 4.3.0 + lockfile `npm audit fix` agar `npm audit` bersih | ACCEPTED |
| D-008 | 2026-10-19 | Domain final berbeda dari situs lama; dev memakai placeholder `niagabajacisoka.local` | ACCEPTED |
| D-007 | 2026-10-19 | Project 001 dikerjakan statis dulu; Laravel+Filament diparkir sebagai Fase 2 | ACCEPTED |
| D-006 | 2026-10-19 | Project 001: dev lokal pakai Docker, produksi shared hosting tanpa Docker | ACCEPTED (direvisi) |
| D-005 | 2026-10-19 | Git init di `company-profile/`, remote GitHub, PAT tidak disimpan di repo | ACCEPTED |
| D-004 | 2026-10-19 | Konvensi Docker ditandai draft | ACCEPTED |
| D-003 | 2026-10-19 | Struktur `notes/` pakai CODE (1–4) dengan PARA di dalam Organize | ACCEPTED |
| D-002 | 2026-10-19 | Project di `projects/NNN-slug/`, catatan di `notes/2-organize/projects/` | ACCEPTED |
| D-001 | 2026-10-19 | Dilarang auto commit/push/merge; selalu konfirmasi | ACCEPTED |

---

## D-024 — Restyle situs (Fase A)
- **Konteks:** Audit UX (9 temuan) dan dua mockup (Arah 1 Terang & Modern, Arah 2 Kontras Industri) — [fase-a-audit-ux](2-organize/projects/001-inti-niaga-baja-fase-a-audit-ux.md). Bahri memilih Arah 1 sebagai dasar + kategori bernomor dan lembar ukuran dari Arah 2.
- **Keputusan:** (1) Token baru di `@theme` (latar `--color-bg`, garis `--color-line`, bayangan, radius lebih besar); komponen: pencarian header (`<details>` + form GET ke `/produk/?q=`, tanpa JS), hero terang dengan pencarian besar, kartu kategori bernomor, kartu produk, tabel "lembar ukuran" (zebra, ukuran kondensed) + stepper jumlah (progresif, JS), kepala halaman terang. (2) **Ilustrasi produk SVG** (`src/assets/ill.svg`, dibangkitkan `mockups/build-ill.mjs`) menggantikan ikon/blok kosong sampai foto asli ada; foto asli tetap diprioritaskan bila ada. (3) **Bar aksi HP** (WhatsApp · Penawaran · Telepon) menggantikan tombol WA melayang (menutupi kolom aksi tabel); di desktop WhatsApp ada di header. (4) Tidak ada gaya/skrip inline, CSP tidak berubah.
- **Dampak:** Tes bertambah (94); data tidak berubah. Belum dikerjakan: panel ringkasan penawaran menempel di desktop (butuh harga di indeks produk), mode gelap, foto asli. Ilustrasi = placeholder, bukan foto produk.

## D-023 — Branch tidak pernah dihapus
- **Konteks:** 2026-10-25 Claude menghapus dua branch lokal yang sudah di-merge (`docs-ws/git-conventions-and-handoff`, lalu `docs-ws/dynamic-submodule-layout` dan `chore-ws/static-submodule` atas permintaan). Bahri menetapkan aturan baru: branch lama dibiarkan sebagai jejak.
- **Keputusan:** (1) Setelah merge (lokal, PR, atau MR) branch **tidak dihapus**, baik lokal maupun remote; opsi "delete branch after merge" tidak dicentang. (2) Penghapusan hanya bila **Bahri yang meminta**, dan Claude **wajib konfirmasi ulang** (sebut nama branch + lokal/remote) lalu menunggu jawaban "ya"/"yes" sebelum eksekusi. (3) Berlaku di repo statis dan repo dinamis (CLAUDE.md, WORKFLOW, git-conventions, MASTER-PROMPT). Menggantikan butir "hapus branch setelah digabung" di D-021.
- **Dampak:** Tiga branch yang sudah terhapus (semuanya sudah di-merge, isinya ada di `main`) bisa dibuat ulang di commit terakhirnya bila Bahri mau: `docs-ws/git-conventions-and-handoff` @ `263b673`, `docs-ws/dynamic-submodule-layout` @ `4213f27` (statis), `chore-ws/static-submodule` @ `6adf6a6` (dinamis).

## D-022 — Repo dinamis per project, banyak model, statis sebagai submodule
- **Konteks:** Bahri: repo dinamis harus per project (akan ada 002, dst.), satu project statis bisa punya **beberapa model dinamis** sebagai referensi, dan update di repo statis cukup di-*pull* ke repo dinamis. Commit pertama repo dinamis (`85088f5`) masih berisi **salinan** bahan statis di root (`docs/legacy/`, `seed/`).
- **Keputusan:** (1) Repo dinamis = workspace: `projects/NNN-slug/` ↔ project statis bernomor sama; tiap model di `projects/NNN-slug/models/mN-<pola>/` dengan dokumen kerja sendiri; kode git `NNN-mN` (memperluas D-021). (2) Repo statis dipasang sebagai **git submodule** `upstream/static/` (bukan clone + `.gitignore`): versi statis terkunci & tercatat, ikut saat clone `--recurse-submodules`, update disengaja lewat `git submodule update --remote` + commit bump. Clone + `.gitignore` ditolak karena hanya ada di satu laptop dan versi tak tercatat. (3) Salinan `docs/legacy/` & `seed/legacy-static/` dihapus dari repo dinamis; dokumen merujuk langsung ke `upstream/static/…`. Yang tetap disalin hanya dokumen hidup: `CLAUDE.md`, `docs/GIT-CONVENTIONS.md`, `projects/001-…/README.md`, `docs/handoff/*`. (4) `upstream/static/` read-only dari repo dinamis; perubahan statis dikerjakan di repo statis lalu di-bump.
- **Dampak:** `export-to-new-repo.ps1` kini hanya menyalin 6 dokumen dan mencetak perintah submodule. Repo statis private → mesin lain butuh akses akun yang sama. Bump submodule bisa memengaruhi semua model: jalankan ulang tes/seeder model aktif.

## D-021 — Konvensi git & handoff per project
- **Konteks:** Workspace akan berisi banyak project (002, dst.). Bahri minta paket handoff dibuat per project dan branching strategy yang memuat nama/nomor project, contoh `feature-001/create-login`. Sampai sekarang semua commit langsung di `main` dengan `feat:`/`docs:` tanpa scope.
- **Keputusan:** (1) Branch `<jenis>-<kode>/<deskripsi-kebab>` (`feature|fix|hotfix|docs|refactor|test|chore|release`); `<kode>` = nomor project 3 digit atau `ws` untuk workspace. (2) Commit Conventional Commits dengan scope kode: `feat(001): …`, `chore(ws): …`; satu commit tidak mencampur dua project. (3) Tag rilis `<kode>-v<semver>`. (4) `main` selalu hijau; gabung lewat PR/merge **setelah konfirmasi** (D-001 tetap). (5) Paket handoff di `handoff/NNN-slug-<tujuan>/` + indeks `handoff/README.md`; paket 001 dipindah dari `handoff/dynamic-repo/` ke `handoff/001-inti-niaga-baja-dynamic/`. (6) Konvensi ikut ke repo dinamis sebagai `docs/GIT-CONVENTIONS.md` (lewat skrip ekspor). Detail: [git-conventions](2-organize/resources/git-conventions.md).
- **Dampak:** Riwayat lama tidak ditulis ulang. Mulai pekerjaan berikutnya, AI membuat branch lebih dulu, dan commit/merge tetap menunggu "ya" Bahri.

## D-020 — Versi dinamis di repo baru, bukan fork
- **Konteks:** Bahri mau membuat web statis 001 menjadi dinamis dan bertanya apakah repo baru sebaiknya fork dari repo ini. GitHub tidak bisa fork repo milik sendiri ke akun yang sama; stack (Laravel vs Eleventy) dan target hosting (VPS vs shared hosting) berbeda; repo statis tetap produk sendiri (go-live MVP + demo).
- **Keputusan:** (1) Repo baru yang bersih (usulan `Company-Profile-Dynamic-Website`), tanpa membawa history. (2) Bahan dibawa lewat salinan terpilih: `handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1` menyalin dokumen acuan (`docs/legacy/`), data JSON + artikel + aset + logika teruji (`seed/legacy-static/`, read-only), dan instruksi AI (`CLAUDE.md`, `docs/handoff/`); commit asal dicatat di `SOURCE.md`. (3) Keputusan arsitektur D-016 vs D-018 **tidak** diputuskan di sini; AI di repo baru wajib menanyakannya ke Bahri sebelum menulis kode (MASTER-PROMPT §5). (4) **Revisi 2026-10-25:** Bahri menegaskan versi dinamis tidak harus Laravel — bisa microservices dengan frontend terpisah. Paket handoff dibuat **agnostik stack**: 3 pola (monolit server-rendered · API-first modular monolith + frontend terpisah [default] · microservices) dengan batas modul `catalog/content/site/identity/media/analytics`; stack per lapisan dipilih di Tahap 0. Deskripsi repo baru juga tanpa nama stack.
- **Dampak:** Repo ini tetap dirawat untuk go-live statis. Kontrak URL publik wajib sama di versi dinamis (DATA-MODEL §1) agar SEO aman saat domain dialihkan. Bila data statis berubah setelah ekspor, jalankan ulang skrip ke folder baru atau impor lewat admin.

## D-019 — Demo publik di Cloudflare Pages
- **Konteks:** Bahri ingin web bisa diakses publik untuk demo ke klien, gratis, dan **tidak terindeks Google**. Data masih DUMMY sehingga go-live resmi (shared hosting, `build:launch`) belum bisa.
- **Keputusan:** (1) Hosting demo = **Cloudflare Pages** (bandwidth tak dibatasi, HTTPS, dukung `_headers`/`_redirects`); GitHub Pages ditolak (tak bisa set header CSP, repo harus publik), Vercel ditolak (paket gratis non-komersial). (2) `scripts/cloudflare-pages.mjs` **menurunkan** `_headers` dari `.htaccess` hasil build (satu sumber: `src/htaccess.njk`) dan `_redirects` dari `redirects.json`; redirect berbasis query string (9) dilewati karena tak didukung Pages; `.htaccess` & `_deploy/` dibuang. (3) Demo noindex berlapis: meta robots + `X-Robots-Tag` di semua respons; **`robots.txt` diubah ke `Allow: /`** khusus Cloudflare, karena `Disallow` mencegah Google membaca noindex (script gagal bila header noindex tak ada). (4) Deploy lewat `scripts/deploy-cloudflare.ps1` (Wrangler `4.149.0` di Docker), token Cloudflare berizin **Pages: Edit saja** di `.env` root (di-ignore), tidak pernah ditampilkan. Tiap deploy = aksi publik → konfirmasi Bahri.
- **Dampak:** Demo live di https://inti-niaga-baja-demo.pages.dev (diverifikasi: 14 URL 200, 404 kustom, file config tak terlayani, 301 redirect, HTTP→HTTPS, 7 header keamanan, noindex). Bukan pengganti go-live resmi (D-006, checklist go-live). Proteksi login (Cloudflare Access) opsional bila data sensitif.

## D-018 — Arsitektur admin terpisah berbasis REST API (PROPOSED)
- **Konteks:** 2026-10-24 Bahri minta "sistem admin terpisah, berbasis REST API, memperhatikan keamanan". D-016 memilih Laravel + **Filament**, yang merupakan panel server-rendered (Livewire), **bukan** REST API. Memori Claude untuk workspace ini kosong; spesifikasi admin hanya ada di prompt asli (`<admin_cms>`) dan roadmap Fase B.
- **Opsi:** backend (Laravel API + Sanctum · PHP native · Node) × frontend admin (Vue 3 + Vite · React + Vite · vanilla) × cara situs publik mengambil data (tetap statis & rebuild dari API · fetch di browser · server-render) × lokasi kerja (project baru `002` di session terpisah · session yang sama).
- **Default yang diajukan Claude:** Laravel API + Sanctum + MySQL; admin SPA Vue 3 + Vite di subdomain/path terpisah; situs publik tetap Eleventy statis yang menarik data dari API saat build (Lighthouse 100 & CSP ketat tetap); project baru `projects/002-…` dengan Docker sesuai WORKFLOW §2.
- **Status:** menunggu jawaban Bahri. Bila diterima, D-016 menjadi SUPERSEDED sebagian (Filament diganti API + SPA) dan quotation Tipe B/C perlu direvisi (D-017).

## D-017 — Quotation 3 jalur × 2 tingkat detail dari satu sumber data
- **Konteks:** Bahri minta quotation harga per halaman & per fitur (include/exclude hosting), lalu versi ringkas, versi dengan admin, versi PHP hemat tanpa VPS, dan tech stack di semua versi.
- **Keputusan:** (1) Folder sendiri `quotation/` di root repo. (2) Tipe **A** statis (yang sudah jadi), **B** + admin Laravel + Filament di VPS (mengikuti D-016), **C** + admin PHP 8 + MySQL ringan di shared hosting; **x.1** rinci per fitur + screenshot, **x.2** ringkas subtotal per halaman. (3) Semua dari **`quotation/src/data.mjs`** → `build.mjs` (Node di Docker) → MD + HTML → PDF Edge headless; tidak ada MD/HTML yang diedit manual. (4) Harga dasar: A 15 jt, B 33 jt, C 25 jt (exclude hosting).
- **Dampak:** Mengubah harga cukup di satu tempat; generator & alat screenshot jadi resource lintas project ([quotation-toolkit](2-organize/resources/quotation-toolkit.md)). Detail: [quotation 001](2-organize/projects/001-inti-niaga-baja-quotation.md).

## D-016 — Arah backoffice dan urutan evolusi
- **Konteks:** Setelah MVP statis selesai, Bahri meminta backoffice lengkap, restyle modern, dan manual operator; WordPress boleh bila lebih baik. Bahri memakai Hostinger tetapi mencoba VPS.
- **Keputusan:** (1) **Laravel + Filament**, gratis semua; WordPress ditolak karena katalog varian, harga massal, activity log, CSP ketat, dan skor Lighthouse tinggi tetap harus dibuat custom di WP dengan permukaan serangan lebih besar. (2) Urutan: restyle (A) → backoffice (B) → manual (C) → go-live dinamis (D). (3) Hosting dinamis = **VPS** (Docker/Composer/cron/Redis mungkin tersedia); situs statis tetap target shared hosting. (4) **Go-live statis dulu** sebagai MVP, tidak menunggu backoffice. (5) Rencana kerja disimpan sebagai roadmap terpisah dari `TODO.md` atas permintaan Bahri.
- **Dampak:** Merevisi sebagian D-007 (Fase 2 tak lagi hanya "diparkir": ada roadmap dan arah, tetapi tiap fase tetap menunggu "gas" Bahri). Detail & centang: [roadmap evolusi](2-organize/projects/001-inti-niaga-baja-roadmap-evolusi.md). Versi Laravel/Filament dan ketersediaan 2FA gratis **harus diverifikasi saat Fase B dimulai**.

## D-015 — Alat rilis dan tes yang tahan perubahan data
- **Konteks:** Tahap 6 menuntut cara unggah yang aman di shared hosting dan checklist go-live yang bisa dibuktikan. Gladi go-live (membalik semua flag DUMMY di salinan data) menunjukkan sebagian tes hanya benar untuk data contoh.
- **Keputusan:** (1) `scripts/package-release.ps1` membuat zip entri-per-entri dengan pemisah `/` (zip .NET Framework memakai `\` → rusak di pengekstrak Linux), memastikan `.htaccess` ikut dan `_deploy/` tidak, menulis sha256, dan menyalin `htaccess-situs-lama`. (2) `scripts/verify-live.ps1` memeriksa domain asli (TLS, redirect, header, sitemap, halaman, aset) dan semua redirect di situs lama. (3) Penanda DUMMY dibalik menjadi `"dummy": false` (bukan dihapus) agar validator mewajibkan flag boolean; validator testimoni menerima `false`. (4) Tes gate/data/JSON-LD dibuat **konsisten pada kedua keadaan** (data contoh dan data asli) — terbukti dengan gladi: 84 tes lulus pada data bersih.
- **Dampak:** Menyerahkan data asli tidak mematahkan tes. `check-dummy.mjs --md` menghasilkan daftar DUMMY otomatis (`001-…-daftar-data-dummy.md`).

## D-014 — Redirect URL lama dengan domain berbeda
- **Konteks:** Domain final ≠ `niagabajacipacung.com` (D-008) dan belum diketahui. Redirect SEO harus datang dari server **situs lama**, bukan situs baru.
- **Keputusan:** `src/_data/redirects.json` menjadi sumber tunggal. Dari situ dibuat (a) blok redirect di `.htaccess` situs baru (aman bila domain sama/pernah dipakai) dan (b) `dist/_deploy/htaccess-situs-lama.txt` — isi `.htaccess` untuk **situs lama**, berisi 301 satu lompatan ke `SITE_URL` + 410 untuk `/administrator`. Tujuan selalu `SITE_URL` + path internal tetap (tanpa masukan pengunjung). Tidak ada redirect "tangkap-semua".
- **Dampak:** Sebelum go-live, build dengan `SITE_URL` domain final lalu pasang file (b) di situs lama. Folder `_deploy/` diblokir (404) dan di-Disallow di robots.txt; jangan di-upload ke situs baru (opsional).
- **Diverifikasi:** `scripts/verify-htaccess.ps1` (Apache 2.4 nyata di Docker): 13 pola URL lama → 301 persis ke tujuan, tanpa rantai; HTTP→HTTPS + host kanonik satu lompatan di mode produksi.

## D-013 — Pipeline aset, header keamanan, dan `.htaccess`
- **Konteks:** Tahap 5 menuntut cache efisien, CSP ketat tanpa `unsafe-eval/inline`, dan skor Lighthouse tinggi di shared hosting (tanpa kontrol server).
- **Keputusan:** (1) CSS (Tailwind CLI) dan JS (esbuild 0.28.2, MIT, code-splitting) diberi hash isi; gambar WebP/OG juga ber-hash → cache **immutable setahun**; HTML/JSON `no-cache`. (2) `src/lib/` dibundel ke JS (tidak lagi disalin mentah). (3) `.htaccess` dihasilkan dari `src/htaccess.njk` (mode pra-rilis vs produksi): CSP `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; frame-src https://www.google.com/maps/; frame-ancestors 'none'; object-src 'none'`, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP; produksi menambah HSTS, `upgrade-insecure-requests`, paksa HTTPS + host kanonik; pra-rilis menambah `X-Robots-Tag: noindex`. (4) Gambar OG dibuat JPEG tanpa teks (WhatsApp/Facebook belum andal membaca WebP; tanpa teks agar tak butuh font sistem).
- **Dampak:** Perubahan isi file otomatis ganti URL → tidak perlu purge cache. Header `Server` tidak bisa diatur dari `.htaccess` (urusan penyedia hosting).

## D-012 — Perilaku katalog (Tahap 4)
- **Konteks:** Prompt meminta filter kategori, filter stok, pencarian nama, dan pagination — tanpa server.
- **Keputusan:** Semua produk dirender statis per kategori (berfungsi tanpa JS). Dengan JS muncul kontrol cari/kategori/stok; status disimpan di URL (`?q=&kategori=&stok=&hal=`) dan **divalidasi dengan daftar putih** (nilai asing diabaikan). Pencarian memakai **nama + merek** (bukan nama kategori, supaya "hollow" tidak memunculkan pipa). Pagination 24 produk/halaman diterapkan pada hasil; dengan 28 produk hanya muncul bila hasil > 24.
- **Dampak:** Tidak ada query server; aman dari injeksi. Bila katalog tumbuh jauh (>150 produk) pertimbangkan memecah halaman statis atau indeks pencarian terpisah.
- **Terkait:** Klik WA tidak disimpan (butuh server). Setiap klik hanya memancarkan event `inb:wa-click` di `document` sebagai kait untuk Fase 2/analitik.

## D-011 — Gambar artikel: ilustrasi SVG, bukan foto AI
- **Konteks:** Bahri: "untuk gambar artikel, ikutin usulan lu". Gambar utama 4 artikel lama berupa gambar buatan AI (Gemini) yang menyerupai foto material/proyek nyata — menyesatkan bila dipasang pada situs bisnis.
- **Keputusan:** Tiap artikel memakai cover **ilustrasi penampang profil baja** (SVG dari sprite, tema "Blueprint & Steel") lewat front matter `cover`. 4 gambar AI diberi `use: "no"` (tidak diolah, tidak boleh dipakai; validator menolak `image:` pada artikel).
- **Dampak:** Konsisten dengan merek, ringan (tanpa unduhan gambar), dan tidak ada risiko hak pakai. Bisa diganti foto asli per artikel kapan saja dengan menambah dukungan `image` bila Bahri punya fotonya.

## D-010 — Hak pakai & penyimpanan foto
- **Konteks:** Foto produk situs lama diduga gambar internet/stok (ada logo/merek pihak lain: Aman Roof, banner vendor, Profit, Nikko Steel). 4 foto asli toko ditemukan (bertanggal 2026-10-07). 4 gambar buatan AI (Gemini) dipakai sebagai gambar artikel. Repo remote mungkin publik.
- **Keputusan:** `img-source/` di-`.gitignore` (tidak di-commit). Tiap gambar punya status `ok | review | no` di `src/_data/images.json`; `no` (2 file) tidak diproses dan validator melarang pemakaiannya. Gambar AI tidak dipakai sebagai foto produk (arahan Bahri: ikuti usulan). Gate go-live menolak selama masih ada gambar `review`.
- **Dampak:** Sebelum go-live Bahri menyediakan foto produk milik sendiri atau mengonfirmasi hak pakai. Hasil olah WebP (`src/assets/img`) tetap bisa ter-commit — **putuskan saat commit** (bila repo publik, pertimbangkan tidak meng-commit foto `review`).

## D-009 — Pin Tailwind 4.3.0
- **Konteks:** `npm audit` pada Tailwind CLI 4.3.3 melaporkan 4 temuan *high* (rantai `@parcel/watcher → micromatch → braces`, ReDoS pola bersarang; tidak ada versi `braces` yang ditambal). Hanya terpakai saat build lokal pada pola glob dari config sendiri, tidak masuk ke produksi.
- **Keputusan:** pin `tailwindcss` dan `@tailwindcss/cli` ke 4.3.0 + `npm audit fix --package-lock-only` → `npm audit` = 0 temuan.
- **Dampak:** Tinjau ulang saat versi Tailwind berikutnya merilis perbaikan; jalankan `npm audit` di checklist deploy.

## D-008 — Domain final berbeda
- **Konteks:** Bahri: domain final **berbeda** dari `niagabajacipacung.com`; contoh `niagabajacisoka.local` untuk development.
- **Keputusan:** `SITE_URL` default `https://niagabajacisoka.local` (placeholder). Build launch menolak host `.local/.test/localhost`. Redirect lama→baru harus **lintas domain** (dipasang di `.htaccess` situs lama), dibuat di Tahap 5; domain final belum diketahui.
- **Catatan:** `.local` dipakai mDNS di sebagian sistem (kadang lambat di Windows); `.test` lebih aman bila perlu `hosts`. Dev lokal hanya memakai `http://localhost:8001`, jadi tidak perlu memetakan host.

## D-007 — Project 001: statis dulu, Laravel+Filament Fase 2
- **Konteks:** Prompt 001 berbasis Laravel + Filament + MySQL + Redis. Setelah assessment, Bahri memilih target shared hosting dan "web statis dulu", tanpa WordPress/PHP lain; import Excel/CSV ditunda.
- **Keputusan:** Fase 1 = website statis (Eleventy + Tailwind + JS vanilla, usulan) dengan data di file JSON/Markdown. Prompt Laravel asli disimpan verbatim sebagai Fase 2 (hanya jika diminta).
- **Dampak:** Fitur server (admin, role, activity log, klik WA tersimpan, cache Redis, import/export) tidak ada di fase 1. Tertulis di brief 001.

## D-006 — Project 001: Docker hanya untuk dev lokal (direvisi 2026-10-19)
- **Konteks:** Awalnya Bahri bilang "shared hosting, jadi gaada docker2an". Lalu diperjelas: **di lokal pakai Docker biar bersih; di shared hosting cukup upload file**.
- **Keputusan:** Docker dipakai untuk development/build/tes lokal (Node 24, `docker compose up --build`, port 8001 = 8000+NNN sesuai konvensi). Produksi = upload isi `dist/` ke shared hosting; tidak ada Docker, Node, PHP, atau database di server.
- **Dampak:** Aturan "Docker wajib" tetap berlaku untuk semua project (versi awal pengecualian dicabut). `docker-conventions.md` tetap relevan (dev saja untuk 001).

## D-005 — Git init, remote GitHub, penanganan PAT
- **Konteks:** Bahri menetapkan remote `https://github.com/bahrimard/Company-Profile-Static-Website.git` dan menyimpan PAT di `C:\Users\mardi\Documents\bahri\.env` (`GITHUB_PAT`).
- **Keputusan:** `git init -b main` di `company-profile/` (root repo), `origin` ke URL tersebut **tanpa token di URL**. `.gitignore` mengecualikan `.env*`. Saat push (setelah konfirmasi Bahri), token diberikan sementara lewat header/credential helper dari env var, tidak ditulis ke `.git/config`.
- **Catatan:** Nama repo remote ("Static-Website") lebih sempit daripada isi workspace (banyak project). Bahri yang menentukan; bisa ditinjau bila ingin repo per project.
- **Dampak:** Commit/push hanya setelah Bahri konfirmasi (T-008, T-009 — keduanya sudah dilakukan atas persetujuan). Remote ternyata sudah berisi `README.md` template; diselesaikan dengan rebase + README workspace (versi lama tetap di history). `.env` PAT di luar repo sehingga tidak ikut ter-track.

## D-004 — Konvensi Docker ditandai draft
- **Konteks:** Prompt project belum diterima, jadi pola riil (stack, port, service) belum diketahui.
- **Keputusan:** Tulis konvensi awal (struktur file wajib, port `8000+NNN`, `.env.example`, healthcheck) sebagai **draft**; finalisasi setelah project #1 (TODO T-005).
- **Dampak:** Boleh berubah tanpa dianggap melanggar.

## D-003 — Struktur `notes/` pakai CODE dengan PARA di Organize
- **Konteks:** Bahri minta CODE Framework (Building a Second Brain) dan semua MD selain README di folder notes.
- **Keputusan:** `1-capture`, `2-organize` (berisi `projects/ areas/ resources/ archive/`), `3-distill`, `4-express`, plus `templates/` dan file lintas-tahap (WORKFLOW, DECISIONS, CHANGELOG, GLOSSARY).
- **Alternatif ditolak:** PARA di level atas (kehilangan alur C→O→D→E yang eksplisit).
- **Dampak:** Alur tampak dari urutan nomor folder.

## D-002 — Pemisahan kode dan catatan
- **Keputusan:** Kode di `projects/NNN-slug/`; brief & catatan di `notes/2-organize/projects/NNN-slug.md`; terhubung lewat nomor.
- **Dampak:** Folder kode bersih, bisa di-zip/dipindah tanpa catatan.

## D-001 — Larangan auto commit/push/merge
- **Keputusan (oleh Bahri):** Haram hukumnya auto commit, push, merge. Claude wajib konfirmasi setiap kali.
- **Dampak:** Tertulis di `CLAUDE.md` §2 dan `notes/WORKFLOW.md` §1. Folder juga belum di-`git init` sampai Bahri memutuskan (TODO T-004).
