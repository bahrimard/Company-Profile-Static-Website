# DECISIONS — Log Keputusan

> Satu keputusan per entri, terbaru di atas. Kerangka lengkap: `templates/adr.md`.
> Status: `PROPOSED` · `ACCEPTED` · `SUPERSEDED` · `REJECTED`

| ID | Tanggal | Judul | Status |
|---|---|---|---|
| D-005 | 2026-10-19 | Git init di `company-profile/`, remote GitHub, PAT tidak disimpan di repo | ACCEPTED |
| D-004 | 2026-10-19 | Konvensi Docker ditandai draft | ACCEPTED |
| D-003 | 2026-10-19 | Struktur `notes/` pakai CODE (1–4) dengan PARA di dalam Organize | ACCEPTED |
| D-002 | 2026-10-19 | Project di `projects/NNN-slug/`, catatan di `notes/2-organize/projects/` | ACCEPTED |
| D-001 | 2026-10-19 | Dilarang auto commit/push/merge; selalu konfirmasi | ACCEPTED |

---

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
