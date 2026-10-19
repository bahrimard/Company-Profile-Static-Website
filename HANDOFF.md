# HANDOFF — Titik Lanjut Kerja

> Baca file ini pertama kali saat melanjutkan kerja (oleh Bahri, di device mana pun, atau oleh Claude di sesi baru).
> **Timpa bagian "Posisi Terkini"** setiap akhir sesi; **tambahkan** satu entri baru di "Riwayat Sesi".

## 🧭 Posisi Terkini (per 2026-10-19)

- **Fase:** scaffolding selesai → menunggu prompt project #1.
- **Sudah ada:** struktur folder, `CLAUDE.md`, `README.md` (+peta file), `TODO.md`, `HANDOFF.md`, dan catatan `notes/` dengan pola CODE + PARA beserta template.
- **Git:** repo sudah di-init (branch `main`), remote `origin` → `https://github.com/bahrimard/Company-Profile-Static-Website.git`, `.gitignore` aktif. Commit scaffolding sudah di-push ke `origin/main` (disetujui Bahri). Identitas git lokal: `bahrimardiansyah`.
- **Belum ada:** project apa pun di `projects/`.
- **Yang ditunggu dari Bahri:** (1) prompt project pertama (T-002), (2) feedback struktur (T-003).

## ▶️ Langkah Berikutnya (urut)

1. Bahri memberi prompt project #1 → simpan verbatim di `notes/1-capture/prompts/001-<slug>.md` (pakai `_TEMPLATE.md`).
2. Buat brief (`notes/templates/project-brief.md`) → simpan di `notes/2-organize/projects/001-<slug>.md`.
3. Daftarkan di `notes/2-organize/projects/PROJECT-INDEX.md` (nomor, port, status).
4. Buat `projects/001-<slug>/` lengkap dengan Docker (`Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.env.example`, `README.md`).
5. Jalankan `docker compose up --build`, verifikasi, lalu update `TODO.md`, `HANDOFF.md`, `notes/CHANGELOG.md`.
6. **Tanya Bahri sebelum commit/push/merge apa pun.**

## ⚙️ Cara Resume di Mesin Baru

Prasyarat: Docker Desktop (atau Docker Engine + Compose v2), editor teks, (opsional) Git.

```bash
cd portfolio/company-profile
# 1. baca file ini + TODO.md
# 2. masuk ke project yang mau dilanjut
cd projects/<NNN-slug>
cp .env.example .env      # isi nilai sesuai kebutuhan, jangan commit .env
docker compose up --build
```

Resume bersama Claude: buka Claude Code di folder `company-profile/`, lalu bilang "lanjut dari HANDOFF". `CLAUDE.md` akan terbaca otomatis.

## 🔒 Hal yang Harus Diingat

- **Tidak boleh auto commit / push / merge.** Selalu konfirmasi dulu ke Bahri.
- Git: `main` sinkron dengan `origin/main` (kecuali perubahan dokumen terbaru yang belum di-commit). Remote punya README template lama di history (4 commit awal, 2026-10-19). PAT GitHub di `..\..\.env` (di luar repo, `GITHUB_PAT`) — jangan ditampilkan atau ditaruh di remote URL.
- Konvensi Docker masih **draft** (`notes/2-organize/resources/docker-conventions.md`).

## 📜 Riwayat Sesi (terbaru di atas)

### 2026-10-19 — Sesi #1b: Git & remote
- **Dikerjakan:** atas arahan Bahri: `git init -b main`, `git remote add origin <URL GitHub>`, buat `.gitignore` (verifikasi `.env` ter-ignore).
- **Keputusan:** PAT tidak ditaruh di remote URL (D-005). `.env` PAT berada di `bahri/.env`, di luar repo.
- **Lanjutan:** set identitas git lokal, commit pertama atas persetujuan Bahri (tanpa Co-Authored-By).
- **Push:** ditolak awalnya karena remote sudah berisi 4 commit (hanya `README.md` template website statis). Atas persetujuan Bahri: `git rebase origin/main`, konflik README diselesaikan dengan versi workspace, lalu push tanpa force. Token via env var sementara, tidak masuk `.git/config`.
- **Tidak dilakukan:** force-push; menampilkan isi `.env`.
- **Lanjut dari:** perubahan dokumen status ini belum di-commit (tunggu konfirmasi Bahri); menunggu prompt project #1.

### 2026-10-19 — Sesi #1: Scaffolding
- **Dikerjakan:** membuat `company-profile/` di dalam `portfolio/`, semua file MD inti, struktur `notes/` (CODE + PARA), template.
- **Keputusan:** nama folder `company-profile` (kebab-case); project di `projects/NNN-slug/`; bahasa dokumen Indonesia; konvensi Docker ditandai draft.
- **Tidak dilakukan:** git init, commit, push, project apa pun.
- **Lanjut dari:** menunggu prompt project #1.

<!-- Template entri baru:
### YYYY-MM-DD — Sesi #N: <judul>
- **Dikerjakan:**
- **Keputusan:**
- **Tidak dilakukan / blocker:**
- **Lanjut dari:**
-->
