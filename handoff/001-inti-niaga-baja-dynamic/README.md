# Paket Handoff — 001 Inti Niaga Baja → Versi Dinamis

> **Apa ini:** dokumen yang dibutuhkan AI lain (atau sesi Claude baru) untuk membuat versi **dinamis** project statis 001 di repo `Company-Profile-Dynamic-Website`.
> **Dibuat:** 2026-10-25 oleh Claude atas permintaan Bahri. Keputusan: [D-020](../../notes/DECISIONS.md) (repo baru), [D-021](../../notes/DECISIONS.md) (konvensi git & handoff per project), [D-022](../../notes/DECISIONS.md) (repo dinamis per project, banyak model, repo statis sebagai submodule).

## Struktur repo dinamis

Repo dinamis adalah **workspace banyak project**. Repo statis dipasang utuh sebagai **git submodule** di `upstream/static/`, jadi data, aset, kode situs, dan dokumen statis **tidak disalin**: cukup dirujuk, dan di-update dengan bump submodule. Satu project statis bisa punya **beberapa model dinamis**.

```
Company-Profile-Dynamic-Website/
├─ .gitmodules                        ← upstream/static → repo statis
├─ upstream/static/                   ← SUBMODULE (repo statis utuh, dikunci di satu commit, read-only)
│  ├─ projects/001-inti-niaga-baja/   ← kode situs, data JSON, artikel, aset, logika + tes
│  └─ notes/                          ← prompt asli, keputusan, roadmap, checklist, pricing hosting
├─ CLAUDE.md                          ← aturan workspace (dari CLAUDE.template.md)
├─ docs/GIT-CONVENTIONS.md            ← kode `001`, `001-m1`, `ws` (D-021)
└─ projects/
   └─ 001-inti-niaga-baja/
      ├─ README.md                    ← peta bahan di submodule + tabel model (dari PROJECT-README.template.md)
      ├─ docs/handoff/                ← MASTER-PROMPT.md, DATA-MODEL.md, README.md (file ini)
      └─ models/                      ← dibuat per model: m1-<pola>/, m2-<pola>/, …
```

## Isi paket (di repo statis)

| File | Jadi apa di repo dinamis |
|---|---|
| [`MASTER-PROMPT.md`](MASTER-PROMPT.md) | `projects/001-…/docs/handoff/` — instruksi AI: aturan, submodule, model & pola arsitektur yang masih terbuka, tahap kerja, kriteria selesai |
| [`DATA-MODEL.md`](DATA-MODEL.md) | `projects/001-…/docs/handoff/` — kontrak URL, peta JSON → tabel, modul pemilik data, aturan seeder |
| [`CLAUDE.template.md`](CLAUDE.template.md) | `CLAUDE.md` root |
| [`PROJECT-README.template.md`](PROJECT-README.template.md) | `projects/001-…/README.md` |
| [`export-to-new-repo.ps1`](export-to-new-repo.ps1) | (tidak disalin) skrip yang menyalin 6 dokumen di atas + konvensi git |

## Cara pakai

1. Repo `Company-Profile-Dynamic-Website` di-clone di sebelah repo statis (sudah, 2026-10-25).
2. Dari root repo statis, salin dokumen:
   ```powershell
   powershell -File handoff/001-inti-niaga-baja-dynamic/export-to-new-repo.ps1 -Target "C:\path\ke\Company-Profile-Dynamic-Website"
   ```
3. Di repo dinamis, pasang repo statis sebagai submodule (sekali):
   ```bash
   git submodule add https://github.com/bahrimard/Company-Profile-Static-Website.git upstream/static
   ```
4. Tinjau, lalu commit (dengan konfirmasi Bahri).
5. Buka AI di repo dinamis: *"Baca CLAUDE.md dan projects/001-inti-niaga-baja/docs/handoff/MASTER-PROMPT.md, lalu jalankan langkah pertama."*

## Merawat setelah itu

- **Update statis** (setelah ada commit baru di repo statis): di repo dinamis `git submodule update --remote upstream/static` → tinjau → commit `chore(001): bump static to <sha>`.
- **Clone di mesin lain:** `git clone --recurse-submodules https://github.com/bahrimard/Company-Profile-Dynamic-Website.git` (repo statis private: akun yang sama harus punya akses).
- Revisi MASTER-PROMPT/DATA-MODEL berikutnya dilakukan **di repo dinamis**; paket di sini jadi arsip versi awal.
