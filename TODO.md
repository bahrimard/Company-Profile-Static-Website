# TODO — Action Items

> Satu sumber kebenaran untuk semua action item. Update setiap ada perubahan status.
> Terakhir diperbarui: 2026-10-19

## Legenda atribut

| Atribut | Nilai / Format |
|---|---|
| **ID** | `T-NNN`, berurutan, tidak dipakai ulang |
| **Status** | `TODO` · `DOING` · `BLOCKED` · `WAITING` (nunggu Bahri) · `DONE` · `DROPPED` |
| **Prioritas** | `P0` kritis · `P1` tinggi · `P2` normal · `P3` rendah |
| **Dibuat / Due / Selesai** | `YYYY-MM-DD` (`-` jika belum ada) |
| **Owner** | `Bahri` · `Claude` · `Bersama` |
| **Area / Project** | Kategori PARA atau nomor project (mis. `001`) |
| **Tag** | bebas, mis. `docker`, `docs`, `setup` |
| **Catatan** | konteks singkat / link ke file terkait |

Aturan: butuh konfirmasi Bahri untuk apa pun yang menyentuh git (commit/push/merge) → tandai `WAITING`.

---

## 🔥 Aktif / Menunggu

| ID | Judul | Status | Prio | Dibuat | Due | Owner | Area/Project | Tag | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| T-002 | Berikan prompt project #1 | WAITING | P1 | 2026-10-19 | - | Bahri | 001 | prompt | Simpan ke `notes/1-capture/prompts/001-*.md` begitu diterima |
| T-003 | Review struktur scaffolding ini & beri koreksi | WAITING | P2 | 2026-10-19 | - | Bahri | setup | review | Lihat [README.md](README.md) |

## 📥 Backlog

| ID | Judul | Status | Prio | Dibuat | Due | Owner | Area/Project | Tag | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| T-005 | Finalisasi konvensi Docker (port, base image, healthcheck) setelah lihat prompt #1 | TODO | P2 | 2026-10-19 | - | Claude | docker | docker, conventions | Draft di `notes/2-organize/resources/docker-conventions.md` |
| T-007 | Buat template project berbasis Docker (starter) | TODO | P3 | 2026-10-19 | - | Claude | docker | template | Setelah project #1 menunjukkan pola yang berulang |

## ✅ Selesai

| ID | Judul | Status | Prio | Dibuat | Selesai | Owner | Area/Project | Tag | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| T-009 | Push pertama ke `origin/main` | DONE | P2 | 2026-10-19 | 2026-10-19 | Claude | setup | git | Disetujui Bahri. Remote sudah berisi 4 commit (README template); di-rebase, konflik README → pakai versi workspace. Tanpa force. PAT via env sementara (D-005) |
| T-008 | Commit pertama (scaffolding) | DONE | P2 | 2026-10-19 | 2026-10-19 | Claude | setup | git | Disetujui Bahri (daftar file + pesan). Identitas git lokal diset; tanpa trailer Co-Authored-By atas permintaan Bahri |
| T-004 | `git init` + pasang remote `origin` | DONE | P2 | 2026-10-19 | 2026-10-19 | Claude | setup | git | Atas arahan Bahri. Branch `main`, remote GitHub; tanpa commit/push. Lihat D-005 |
| T-006 | Buat `.gitignore` root | DONE | P3 | 2026-10-19 | 2026-10-19 | Claude | setup | git | `.env*` (kecuali `.env.example`) ter-ignore, sudah dicek |
| T-001 | Scaffolding folder `company-profile` + semua MD (CLAUDE, README, TODO, HANDOFF, notes CODE/PARA) | DONE | P1 | 2026-10-19 | 2026-10-19 | Claude | setup | setup, docs | Di-commit di T-008 |

---

## Template baris baru

```
| T-NNN | Judul | TODO | P2 | YYYY-MM-DD | - | Claude/Bahri | area-atau-NNN | tag | catatan |
```
