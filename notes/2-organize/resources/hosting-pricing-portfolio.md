# Perbandingan Biaya Hosting untuk Portfolio (Cloudflare vs Hostinger vs Gratisan)

> **Tanggal cek harga: 2026-10-25.** Semua angka diambil dari halaman pricing/dokumentasi resmi pada tanggal itu (tautan di §8). Harga berubah sering — cek ulang sebelum bayar.
> Kurs asumsi: **USD 1 ≈ Rp18.000** (dibulatkan dari JISDOR awal Okt 2026 ± Rp17.900). Harga Hostinger **belum termasuk PPN**; tagihan Cloudflare juga bisa kena pajak.
> Konteks: workspace portfolio Bahri (5–10 project), project 001 sudah jalan gratis di Cloudflare Pages (D-019). Quotation di `quotation/` memakai asumsi harga lama — dokumen ini tidak mengubahnya.

---

## 1. TL;DR — rekomendasi tegas

| Skenario | Opsi GRATIS terbaik | Opsi BERBAYAR termurah yang realistis |
|---|---|---|
| **(a) Statis** (Eleventy, seperti 001) | **Cloudflare Pages / Workers Static Assets** — gratis, bandwidth tidak dibatasi, 100 project | Tidak perlu bayar. (Hostinger Single Rp12.900/bln hanya kalau butuh email/hPanel.) |
| **(b) Monolit dinamis** (Laravel + MySQL + Redis + queue + cron) | **Oracle Cloud Always Free (Ampere A1, 2 OCPU/12 GB)** + Docker Compose + **Cloudflare (proxy/Tunnel) di depan** | **Hostinger VPS KVM 1** Rp116.900/bln (promo) → Rp193.900/bln (perpanjangan); satu VPS menampung semua project dinamis + Cloudflare gratis di depan |
| **(c) Microservices** (beberapa API + DB + queue) | **Kalau mau TypeScript:** Cloudflare Workers Free (service bindings + D1 + Queues + KV). **Kalau mau PHP/Docker:** Oracle A1 + Docker Compose | **Kalau TypeScript:** Workers Paid **$5/bln (± Rp90rb)** untuk SEMUA project. **Kalau Docker multi-service:** Hostinger **KVM 2** Rp151.900/bln (promo) → Rp232.900/bln |

**Saran gw untuk 5–10 project portfolio (setahun):**
- **Jalur nol rupiah:** Cloudflare Free (semua statis + API TS) + Oracle Always Free (semua yang butuh PHP/MySQL/Docker), dihubungkan lewat Cloudflare Tunnel. **Rp0/th** (+ domain kalau mau).
- **Jalur "tenang, ga ribet":** Cloudflare Free untuk statis + **Hostinger KVM 1** untuk semua backend Docker. **± Rp1,4 jt/th** (promo, sebelum PPN), naik ke ± Rp2,33 jt/th saat perpanjangan.
- **Jalur "all-in Cloudflare":** hanya masuk akal kalau backend ditulis ulang ke Workers (TS/Hono). **$5/bln ≈ Rp1,08 jt/th** flat. Laravel di Cloudflare Containers *bisa* tapi mahal kalau selalu nyala (lihat §3.3).

---

## 2. Asumsi

- 5–10 project portfolio, trafik **rendah** (demo, recruiter, < 1.000 kunjungan/hari per project).
- Statis: build Eleventy/Vite/Astro, output < 20.000 file per situs.
- Monolit: Laravel 11/12 + MySQL 8 + Redis + queue worker + scheduler (cron), dijalankan via Docker Compose (sesuai konvensi workspace).
- Microservices: 3–5 service API + 1–2 DB + message queue.
- Satu domain utama + subdomain per project (mis. `001.domainlu.com`), atau pakai subdomain gratis `*.pages.dev` / `*.workers.dev`.
- Portfolio, bukan produksi klien → downtime sesekali & cold start masih bisa diterima.

---

## 3. Cloudflare (cek 2026-10-25)

### 3.1 Workers & layanan pendukung — Free vs Paid

Paid = **Workers Paid, minimum $5/bln per akun** (bukan per project — satu langganan menutup semua project di akun).

| Produk | Free | Paid ($5/bln, sudah termasuk) | Lebih dari itu |
|---|---|---|---|
| **Workers** requests | 100.000/hari | 10 jt/bln | $0,30 / jt |
| Workers CPU | **10 ms per invocation** | 30 jt CPU-ms/bln (maks 5 menit/request, default 30 dtk) | $0,02 / jt CPU-ms |
| **Static assets** (Workers) | **gratis & unlimited** | gratis & unlimited | — |
| **Workers KV** | 100rb read, 1rb write/hari, 1 GB | 10 jt read, 1 jt write/bln, 1 GB | $0,50/jt read, $5/jt write, $0,50/GB |
| **D1** (SQLite) | 5 jt row read, 100rb row write/hari, 5 GB total | 25 M row read, 50 jt row write/bln, 5 GB | $0,001/jt read, $1/jt write, $0,75/GB |
| **Queues** | 10.000 operasi/hari, retensi 24 jam | 1 jt operasi/bln, retensi 4–14 hari | $0,40/jt |
| **Durable Objects** (SQLite) | 100rb request/hari, 13.000 GB-s/hari, 5 GB | 1 jt request, 400rb GB-s/bln | $0,15/jt req, $12,50/jt GB-s |
| **Hyperdrive** (pool ke Postgres/MySQL eksternal) | 100.000 query/hari | unlimited | — |
| **Workers Logs** | 200rb event/hari, simpan 3 hari | 20 jt/bln, simpan 7 hari | $0,60/jt (pindah ke skema Observability mulai 1 Des 2026) |
| **Containers** | **tidak tersedia** | lihat §3.3 | lihat §3.3 |

### 3.2 Pages, R2, Tunnel, Registrar

| Produk | Gratis | Catatan |
|---|---|---|
| **Pages** (Free) | 500 build/bln, 1 build bersamaan, 100 project/akun, 20.000 file/situs, maks 25 MiB/file, 100 custom domain/project, bandwidth tidak dibatasi di halaman limit | Alternatif: Workers Static Assets (100 Worker di Free, 500 di Paid) |
| **R2** (object storage) | 10 GB-bln, 1 jt Class A, 10 jt Class B / bln, **egress gratis** | Lewat itu: $0,015/GB-bln, $4,50/jt Class A, $0,36/jt Class B |
| **Tunnel** (`cloudflared`) | gratis, 1.000 tunnel/akun | Expose server di Oracle/VPS/laptop tanpa IP publik & tanpa buka port |
| **Zero Trust / Access** | gratis s/d 50 user | Kunci panel admin (Filament dsb.) di balik login |
| **Registrar** | — | Harga domain **at cost, tanpa markup** (harga per TLD cek di dashboard; `.id`/`.my.id` belum tentu didukung) |
| **Plan domain (DNS/CDN/SSL)** | Free plan | Cukup untuk portfolio |

### 3.3 Laravel/PHP di Cloudflare — fakta penting

- **PHP/Laravel TIDAK jalan native di Workers.** Workers = JavaScript/TypeScript/WASM (plus Python). D1 juga hanya bisa diakses dari Worker, bukan dari PHP biasa.
- Opsi menjalankan Laravel "di Cloudflare":
  1. **Cloudflare Containers** (butuh Workers Paid). Disk container **ephemeral** → MySQL/Redis tetap harus di luar (mis. DB managed lain). Cocok kalau container bisa *sleep* saat sepi.
  2. **Backend di tempat lain** (Oracle Free / VPS Hostinger) + **Cloudflare di depan** (DNS proxy / Tunnel / cache / WAF). **← paling masuk akal.**
  3. **Tulis ulang backend ke Workers** (Hono/TS + D1 + Queues). Murah banget, tapi bukan Laravel lagi.

**Tarif Containers** (Workers Paid): termasuk 25 GiB-jam memori, 375 vCPU-menit, 200 GB-jam disk, 1 TB egress (NA/EU; 500 GB region lain) per bulan. Lewat itu: memori $0,0000025/GiB-dtk, CPU $0,000020/vCPU-dtk, disk $0,00000007/GB-dtk, egress $0,025–0,05/GB.

Tipe instance: `lite` 1/16 vCPU 256 MiB · `basic` 1/4 vCPU 1 GiB · `standard-1` 1/2 vCPU 4 GiB · `standard-2` 1 vCPU 6 GiB · `standard-3` 2 vCPU 8 GiB · `standard-4` 4 vCPU 12 GiB.

**Hitungan kasar 1 container `basic` (Laravel kecil):**

| Pola | Memori | CPU (asumsi terburuk: CPU ditagih penuh selama hidup) | Disk | Total/bln |
|---|---|---|---|---|
| Nyala 24/7 (730 jam) | 705 GiB-jam lebih × 3.600 × $0,0000025 ≈ **$6,3** | 10.575 vCPU-mnt lebih × 60 × $0,00002 ≈ **$12,7** | ≈ $0,7 | **≈ $25 (± Rp450rb)** termasuk $5 |
| Tidur saat sepi (aktif ± 30 jam/bln) | ≈ $0,05 | ≈ $0,09 | $0 | **≈ $5 (± Rp90rb)** |

→ Containers baru murah kalau **scale-to-zero** (cold start beberapa detik). Plus DB eksternal. Untuk 5–10 Laravel nyala terus, jauh lebih mahal dari 1 VPS.

---

## 4. Hostinger Indonesia (cek 2026-10-25, harga belum PPN)

### 4.1 Web hosting (shared) & Cloud

| Paket | Promo /bln | Kontrak promo | Perpanjangan /bln | Website | Storage |
|---|---|---|---|---|---|
| Single | Rp12.900 | 48 bln | Rp54.900 | 1 | 10 GB SSD |
| Premium | Rp23.900 | 48 bln | Rp84.900 | 3 | 20 GB SSD |
| Unlimited | Rp35.900 | 48 bln | Rp121.900 | unlimited | 50 GB NVMe |
| Cloud Startup | Rp116.900 | 48 bln | Rp310.900 | unlimited (10 web app) | 100 GB NVMe, 4 core, 4 GB RAM, 100 PHP worker |
| Cloud Professional | Rp174.900 | 48 bln | tidak tertera | — | — |
| Cloud Enterprise | Rp368.900 | 48 bln | tidak tertera | — | — |

- Bayar di muka: Premium 48 bln = **Rp1.147.200**; Single 48 bln = Rp619.200.
- Fitur yang disebut halaman: SSH, Git, WP-CLI, MySQL manager, versi PHP, Node.js — tapi **limit per paket (cron, proses, inode) tidak dirinci di halaman utama**; cek artikel "parameter dan limit paket hosting" sebelum beli.
- Realita shared hosting untuk Laravel: jalan untuk web + cron scheduler; **queue worker permanen, Redis, Docker tidak bisa/terbatas.** Melanggar aturan workspace "Docker untuk dev lokal"? Tidak — dev tetap Docker, produksi boleh beda (D-006).

### 4.2 VPS KVM

| Paket | vCPU | RAM | NVMe | Bandwidth | Promo /bln | Perpanjangan /bln |
|---|---|---|---|---|---|---|
| **KVM 1** | 1 | 4 GB | 50 GB | 4 TB | **Rp116.900** | Rp193.900 |
| **KVM 2** | 2 | 8 GB | 100 GB | 8 TB | **Rp151.900** | Rp232.900 |
| KVM 4 | 4 | 16 GB | 200 GB | 16 TB | Rp213.900 | Rp465.900 |
| KVM 8 | 8 | 32 GB | 400 GB | 32 TB | Rp426.900 | Rp853.900 |

- Halaman menulis "biaya perpanjangan … untuk 2 tahun" → promo kemungkinan berlaku untuk **komitmen 24 bln**; pastikan di checkout. KVM 1 × 24 bln ≈ **Rp2.805.600** di muka.
- Root access → Docker Compose + reverse proxy (Caddy/Traefik) → **semua project dinamis di satu VPS**, Cloudflare Free di depan (DNS, SSL, cache).
- KVM 1 (4 GB RAM) cukup untuk ± 3–5 Laravel kecil + 1 MySQL bersama + 1 Redis. KVM 2 untuk microservices / lebih banyak container.

---

## 5. Alternatif gratis/murah (cek 2026-10-25)

| Layanan | Yang gratis | Batasan penting | Cocok untuk |
|---|---|---|---|
| **Oracle Cloud Always Free** | Ampere A1: 1.500 OCPU-jam + 9.000 GB-jam/bln (= **2 OCPU + 12 GB RAM**, maks 2 instance); 2 VM AMD micro (1/8 OCPU, 1 GB); 200 GB block storage; **10 TB egress/bln**; 2 Autonomous DB (20 GB); 1 MySQL HeatWave (50 GB); 1 load balancer 10 Mbps | Daftar perlu kartu (verifikasi); harus di **home region**; sering "out of host capacity"; **instance idle bisa diambil** (CPU p95, network, dan memori < 20% selama 7 hari); tanpa SLA | **Juara gratis** untuk Laravel/Docker/microservices |
| **GitHub Pages** | Hosting statis | Situs ≤ 1 GB, soft limit 100 GB bandwidth/bln, 10 build/jam; **dilarang untuk situs bisnis/e-commerce** | Statis personal; Cloudflare Pages tetap lebih bebas |
| **Render** (free) | Web service 750 jam/bln, Postgres 1 GB, Key Value | Web tidur setelah 15 menit idle (bangun ± 1 menit); FS ephemeral; **Postgres gratis kedaluwarsa 30 hari**; Key Value hilang saat restart; cron/worker tidak gratis | Demo API sesekali; bukan rumah permanen |
| **Fly.io** | **Tidak ada free tier compute** lagi (hanya 10 GB snapshot) | Termurah shared-cpu-1x 256 MB $2,19/bln, volume $0,15/GB, egress Asia $0,04/GB | Bayar-per-detik murah, tapi tidak gratis |
| **Koyeb** | Halaman pricing kini **tidak menampilkan compute gratis** (hanya Postgres "Free 5h" 0,25 vCPU/1 GB); paket termurah Pro $29/bln | Tidak direkomendasikan untuk kebutuhan ini | — |
| **Neon** (Postgres serverless) | 100 project, 1 GB/project (20 GB total), 100 CU-jam/project | Scale-to-zero setelah 5 menit (tidak bisa dimatikan) → cold start | DB untuk Workers (via Hyperdrive) / Containers / Render |
| **Supabase** | 2 project aktif, 500 MB DB, 5 GB egress, 50rb MAU | **Project di-pause setelah 1 minggu tidak aktif**; Pro $25/bln | Auth + Postgres untuk SPA |
| **Turso** (libSQL/SQLite) | 100 DB, 5 GB, 500 jt row read, 10 jt row write/bln | Paket termurah Developer $4,99/bln | DB edge alternatif D1 |

---

## 6. Estimasi biaya untuk 5–10 project

Asumsi campuran: 5 statis, 3 monolit Laravel, 1–2 microservices. Domain belum dihitung (cek harga TLD di Cloudflare Registrar; atau pakai subdomain gratis `*.pages.dev`/`*.workers.dev`).

| Paket solusi | Statis | Monolit | Microservices | /bulan | /tahun (promo) | /tahun (perpanjangan) |
|---|---|---|---|---|---|---|
| **A. Full gratis** | CF Pages | Oracle A1 + Docker + CF Tunnel | Oracle A1 (atau Workers Free kalau TS) | **Rp0** | **Rp0** | Rp0 |
| **B. Hybrid hemat** ⭐ | CF Pages | Hostinger KVM 1 + CF Free | KVM 1 (container tambahan) | ± Rp116.900 | ± **Rp1,40 jt** | ± Rp2,33 jt |
| **B+. Hybrid lega** | CF Pages | Hostinger KVM 2 + CF Free | KVM 2 | ± Rp151.900 | ± Rp1,82 jt | ± Rp2,79 jt |
| **C. All-in Cloudflare (TS)** | CF Pages | rewrite ke Workers + D1 | Workers + Queues + D1 | $5 ≈ Rp90rb | ± **Rp1,08 jt** | sama |
| **D. Cloudflare + Laravel di Containers** | CF Pages | 3 × Containers `basic` + Neon free | Containers | $5–$65 ≈ Rp90rb–1,2 jt (tergantung tidur/nyala) | Rp1,1–14 jt | sama |
| **E. Shared hosting** | Hostinger Premium (atau CF Pages) | Hostinger Premium (Laravel tanpa queue worker/Redis) | **tidak bisa** | Rp23.900 | Rp287rb (bayar 48 bln = Rp1,15 jt) | Rp1,02 jt |

Semua harga Hostinger + PPN; Cloudflare bisa + pajak. Harga USD ikut kurs.

---

## 7. Catatan keputusan & langkah berikut (saran)

1. **Statis: tetap Cloudflare Pages.** Sudah terbukti di 001 (D-019), Rp0, CDN global. Tidak ada alasan bayar.
2. **Dinamis: mulai dari Oracle Always Free.** Coba bikin instance A1 di region Singapore/Jakarta; kalau mentok "out of host capacity" atau takut direklamasi, pindah ke **Hostinger KVM 1** (Docker Compose yang sama, tinggal pindah).
3. **Cloudflare tetap di depan apa pun backend-nya** (DNS + SSL + cache + Tunnel + Access untuk panel admin) — gratis.
4. **Workers Paid $5** baru diambil kalau ada project yang memang Workers-native (TS/Hono) dan melewati batas Free (mis. 10 ms CPU/request), atau mau coba Containers.
5. Hindari: Render/Supabase free sebagai rumah permanen (kedaluwarsa/pause), GitHub Pages untuk situs berbau bisnis (melanggar ToS).
6. Kalau Bahri setuju arah ini → catat sebagai keputusan baru di `notes/DECISIONS.md` (belum dibuat; ini masih riset).

---

## 8. Sumber (diakses 2026-10-25)

Cloudflare:
- Workers pricing (Workers, KV, D1, Queues, DO, Logs, Containers): https://developers.cloudflare.com/workers/platform/pricing/
- Containers pricing & instance types: https://developers.cloudflare.com/containers/pricing/
- R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Hyperdrive pricing: https://developers.cloudflare.com/hyperdrive/platform/pricing/
- Registrar: https://www.cloudflare.com/products/registrar/
- Tunnel gratis: https://blog.cloudflare.com/tunnel-for-everyone · Tunnels for Platforms (1.000 tunnel gratis): https://developers.cloudflare.com/tunnel/features/tunnels-for-platforms/
- Plans: https://www.cloudflare.com/plans/

Hostinger (Indonesia):
- Web hosting: https://www.hostinger.com/id/web-hosting
- VPS: https://www.hostinger.com/id/vps-hosting
- Cloud hosting: https://www.hostinger.com/id/cloud-hosting

Alternatif:
- Oracle Always Free: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Render free: https://render.com/docs/free
- Fly.io: https://fly.io/pricing/
- Koyeb: https://www.koyeb.com/pricing
- Neon: https://neon.com/pricing
- Supabase: https://supabase.com/pricing
- Turso: https://turso.tech/pricing

Kurs: JISDOR ± Rp17.898–17.917 (5–6 Okt 2026), via https://journalarta.com/news/2026/10/06/rupiah-hari-ini-6-oktober-2026/ — dibulatkan Rp18.000.
