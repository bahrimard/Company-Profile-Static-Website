# Paket Handoff — Repo Baru "Inti Niaga Baja Dinamis"

> **Apa ini:** semua bahan yang dibutuhkan AI lain (atau sesi Claude baru) untuk memulai versi **dinamis** Inti Niaga Baja di **repo baru**, tanpa harus membaca seluruh repo statis ini.
> **Dibuat:** 2026-10-25 oleh Claude atas permintaan Bahri. Keputusan pemisahan repo: [D-020](../../notes/DECISIONS.md).
> **Sumber:** repo `bahrimard/Company-Profile-Static-Website`, branch `main`. Commit acuan dicatat otomatis oleh skrip ekspor di `docs/legacy/SOURCE.md`.

## Isi paket

| File | Untuk siapa | Isi |
|---|---|---|
| `README.md` | Bahri | File ini: cara pindah ke repo baru |
| [`MASTER-PROMPT.md`](MASTER-PROMPT.md) | AI di repo baru | Konteks, aturan keras, keputusan yang terbawa, **pola arsitektur & stack yang masih terbuka** (monolit → API-first → microservices), ruang lingkup, urutan kerja, kriteria selesai |
| [`DATA-MODEL.md`](DATA-MODEL.md) | AI di repo baru | Peta data JSON statis → tabel database, kontrak URL yang wajib dipertahankan, aturan seeder |
| [`CLAUDE.template.md`](CLAUDE.template.md) | Repo baru | Calon `CLAUDE.md` di root repo baru (diganti nama oleh skrip ekspor) |
| [`export-to-new-repo.ps1`](export-to-new-repo.ps1) | Bahri | Menyalin paket ini + data + aset + dokumen acuan ke folder repo baru |

## Cara pakai (± 10 menit)

1. **Buat repo kosong** di GitHub (usulan nama: `Company-Profile-Dynamic-Website`), lalu clone ke laptop. Contoh:
   `C:\Users\Mardiansyah Bahri\Documents\portfolio\company profile\Company-Profile-Dynamic-Website`
2. **Jalankan skrip ekspor** dari root repo statis ini:
   ```powershell
   powershell -File handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1 -Target "C:\path\ke\Company-Profile-Dynamic-Website"
   ```
   Skrip hanya **menyalin** (tidak menghapus apa pun, menolak menimpa file yang sudah ada kecuali `-Force`), tidak menjalankan git, dan tidak menyalin `.env`, `img-source/`, `node_modules/`, atau `dist/` (kecuali font hasil build).
3. **Buka Claude Code (atau AI lain) di folder repo baru** dan bilang:
   > "Baca CLAUDE.md dan docs/handoff/MASTER-PROMPT.md, lalu jalankan langkah pertama."
   AI akan **bertanya dulu** soal keputusan arsitektur yang masih terbuka (lihat MASTER-PROMPT §5) sebelum menulis kode.
4. Commit pertama di repo baru dilakukan **setelah Bahri melihat isinya** (aturan tanpa auto commit tetap berlaku).

## Hasil di repo baru

```
<repo-baru>/
├─ CLAUDE.md                     ← dari CLAUDE.template.md
├─ docs/
│  ├─ GIT-CONVENTIONS.md         ← branch `feature-001/...`, commit `feat(001): ...` (D-021)
│  ├─ handoff/                   ← MASTER-PROMPT.md, DATA-MODEL.md, README.md
│  └─ legacy/                    ← dokumen acuan dari repo statis (read-only)
│     ├─ SOURCE.md               ← repo + commit asal, tanggal ekspor
│     ├─ prompt-asli.md          ← prompt asli verbatim (spesifikasi fungsional; stack-nya tidak mengikat)
│     ├─ roadmap-evolusi.md, decisions-statis.md, brief.md, audit-situs-lama.md
│     ├─ hosting-pricing-portfolio.md  ← perbandingan biaya hosting (statis/monolit/microservices)
│     ├─ checklist-go-live.md, checklist-migrasi.md, panduan-deploy-statis.md
│     ├─ daftar-data-dummy.md, quotation-001.md
│     └─ content-guide-statis.md
└─ seed/legacy-static/           ← bahan seeder & aset (read-only, jangan diedit; impor ke DB)
   ├─ data/*.json                ← sumber data (site, kategori, produk+varian, dst.)
   ├─ articles/*.md              ← 4 artikel (front matter + Markdown)
   ├─ assets/css/main.css        ← design token & komponen (Tailwind v4 @theme)
   ├─ assets/icons.svg           ← sprite ikon + ilustrasi penampang baja
   ├─ assets/img/                ← gambar hasil olah (WebP ber-hash, favicon, OG)
   ├─ assets/fonts/              ← font self-host (dari build terakhir)
   └─ reference/src/lib + tests/ ← logika murni yang sudah teruji (WA, berat, filter, JSON-LD…)
```

## Yang TIDAK ikut (sengaja)

- `img-source/` (foto sumber situs lama, hak pakai belum jelas — D-010) dan `.env` (secret).
- Kode Eleventy (template `.njk`, `eleventy.config.js`) — stack berbeda; lihat langsung di repo statis bila butuh referensi markup.
- Repo statis ini **tetap hidup** sebagai produk sendiri (go-live shared hosting + demo Cloudflare Pages). Perubahan data di sini tidak otomatis ikut ke repo baru; jalankan ulang skrip ekspor ke folder lain bila perlu bahan terbaru.
