# Company Profile Portfolio

Kumpulan **portfolio project bertema Company Profile** (website profil perusahaan) untuk personal improvement. Setiap project dibangun dari sebuah prompt, dikemas dengan **Docker**, dan didokumentasikan memakai **CODE Framework** (*Building a Second Brain* — Tiago Forte).

- **Pemilik:** Bahri
- **Status:** 🟡 Scaffolding selesai — menunggu prompt project pertama (lihat [HANDOFF.md](HANDOFF.md))
- **Dibuat:** 2026-10-19
- **Remote:** https://github.com/bahrimard/Company-Profile-Static-Website.git (branch `main`; 1 commit lokal, belum di-push)

---

## Mulai dari mana?

| Kamu ingin… | Buka |
|---|---|
| Lanjut kerja / resume | [HANDOFF.md](HANDOFF.md) |
| Lihat daftar tugas | [TODO.md](TODO.md) |
| Paham aturan main & konteks (untuk Claude) | [CLAUDE.md](CLAUDE.md) |
| Daftar project yang ada | [notes/2-organize/projects/PROJECT-INDEX.md](notes/2-organize/projects/PROJECT-INDEX.md) |
| Cara kerja & konvensi | [notes/WORKFLOW.md](notes/WORKFLOW.md) |
| Penjelasan CODE Framework di folder ini | [notes/00-code-framework.md](notes/00-code-framework.md) |

## Cara menjalankan sebuah project

Setiap project berdiri sendiri di `projects/NNN-slug/`:

```bash
cd projects/<NNN-slug>
cp .env.example .env
docker compose up --build
```

Prasyarat: Docker Desktop (atau Docker Engine + Compose v2). Port tiap project terdaftar di `PROJECT-INDEX.md`.

## Aturan penting

- ❌ **Tidak ada auto commit / push / merge.** Semua aksi git harus dikonfirmasi pemilik dulu.
- 🔐 Jangan commit `.env` atau secret apa pun; pakai `.env.example`.
- 🐳 Setiap project wajib bisa jalan dengan `docker compose up --build`.

---

## 🗺️ Peta File & Folder

```
company-profile/
├── .gitignore
├── README.md
├── CLAUDE.md
├── TODO.md
├── HANDOFF.md
├── projects/
│   └── README.md
└── notes/
    ├── README.md
    ├── 00-code-framework.md
    ├── WORKFLOW.md
    ├── DECISIONS.md
    ├── CHANGELOG.md
    ├── GLOSSARY.md
    ├── 1-capture/
    │   ├── INBOX.md
    │   ├── IDEAS.md
    │   └── prompts/
    │       └── _TEMPLATE.md
    ├── 2-organize/
    │   ├── projects/
    │   │   └── PROJECT-INDEX.md
    │   ├── areas/
    │   │   ├── personal-improvement.md
    │   │   └── docker-and-devops.md
    │   ├── resources/
    │   │   └── docker-conventions.md
    │   └── archive/
    │       └── ARCHIVE-LOG.md
    ├── 3-distill/
    │   └── LEARNINGS.md
    ├── 4-express/
    │   └── EXPRESS-PIPELINE.md
    └── templates/
        ├── project-brief.md
        ├── project-readme.md
        ├── adr.md
        └── learning-note.md
```

### Root

| File | Deskripsi singkat |
|---|---|
| [.gitignore](.gitignore) | Aturan file yang tidak di-track git (terutama `.env*` kecuali `.env.example`) |
| [README.md](README.md) | Pintu masuk, cara jalan, peta file (file ini) |
| [CLAUDE.md](CLAUDE.md) | Konteks folder & aturan main untuk Claude (termasuk larangan auto commit/push/merge) |
| [TODO.md](TODO.md) | Daftar action item lengkap dengan status, prioritas, tanggal, owner, tag |
| [HANDOFF.md](HANDOFF.md) | Posisi terakhir, langkah berikutnya, cara resume, riwayat sesi |

### `projects/` — hasil kerja (kode)

| File / Folder | Deskripsi singkat |
|---|---|
| [projects/README.md](projects/README.md) | Aturan penamaan & isi wajib tiap project; project nanti muncul sebagai `NNN-slug/` |

### `notes/` — semua catatan MD detail

| File | Deskripsi singkat |
|---|---|
| [notes/README.md](notes/README.md) | Indeks folder notes |
| [notes/00-code-framework.md](notes/00-code-framework.md) | Penerapan Capture-Organize-Distill-Express + PARA di folder ini |
| [notes/WORKFLOW.md](notes/WORKFLOW.md) | Alur kerja: menerima prompt → project jalan; aturan git & dokumentasi |
| [notes/DECISIONS.md](notes/DECISIONS.md) | Log keputusan teknis/proses (format ADR ringkas) |
| [notes/CHANGELOG.md](notes/CHANGELOG.md) | Riwayat perubahan di workspace |
| [notes/GLOSSARY.md](notes/GLOSSARY.md) | Istilah (CODE, PARA, handoff, dll.) |

#### `notes/1-capture/` — **C**apture: tangkap mentah

| File | Deskripsi singkat |
|---|---|
| [INBOX.md](notes/1-capture/INBOX.md) | Kotak masuk catatan cepat yang belum diproses |
| [IDEAS.md](notes/1-capture/IDEAS.md) | Ide project/fitur/eksperimen |
| [prompts/_TEMPLATE.md](notes/1-capture/prompts/_TEMPLATE.md) | Template untuk menyimpan prompt project dari Bahri (verbatim) |

#### `notes/2-organize/` — **O**rganize: PARA

| File | Deskripsi singkat |
|---|---|
| [projects/PROJECT-INDEX.md](notes/2-organize/projects/PROJECT-INDEX.md) | Registry project: nomor, nama, status, port, link |
| [areas/personal-improvement.md](notes/2-organize/areas/personal-improvement.md) | Area: tujuan & standar pengembangan diri |
| [areas/docker-and-devops.md](notes/2-organize/areas/docker-and-devops.md) | Area: skill Docker/DevOps yang ingin diasah |
| [resources/docker-conventions.md](notes/2-organize/resources/docker-conventions.md) | Resource: konvensi Docker (draft) — struktur, port, env, healthcheck |
| [archive/ARCHIVE-LOG.md](notes/2-organize/archive/ARCHIVE-LOG.md) | Log item yang diarsipkan |

#### `notes/3-distill/` & `notes/4-express/`

| File | Deskripsi singkat |
|---|---|
| [3-distill/LEARNINGS.md](notes/3-distill/LEARNINGS.md) | **D**istill: pelajaran & insight yang diringkas dari tiap project |
| [4-express/EXPRESS-PIPELINE.md](notes/4-express/EXPRESS-PIPELINE.md) | **E**xpress: rencana output (case study, post, demo) dari tiap project |

#### `notes/templates/`

| File | Deskripsi singkat |
|---|---|
| [project-brief.md](notes/templates/project-brief.md) | Brief ringkas satu project (tujuan, scope, stack, acceptance) |
| [project-readme.md](notes/templates/project-readme.md) | Kerangka README untuk dalam folder tiap project |
| [adr.md](notes/templates/adr.md) | Kerangka satu keputusan (konteks, opsi, keputusan, dampak) |
| [learning-note.md](notes/templates/learning-note.md) | Kerangka catatan pelajaran (progressive summarization) |

---

## Merawat peta ini

Setiap menambah/menghapus/memindah file, **update bagian Peta File di atas** di commit/perubahan yang sama.
