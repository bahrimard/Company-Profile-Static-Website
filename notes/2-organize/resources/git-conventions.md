# Konvensi Git — Branch & Commit per Project

> Resource lintas project. Berlaku mulai 2026-10-25 (D-021), untuk repo ini dan repo turunan (mis. `Company-Profile-Dynamic-Website`).
> Tujuan: dari nama branch atau pesan commit langsung kelihatan **project mana** dan **jenis perubahan apa**.
> Aturan keras tetap: **tidak ada commit/push/merge/rebase/PR tanpa "ya" dari Bahri** (D-001). Pesan commit tanpa trailer `Co-Authored-By`.

## 1. Kode lingkup

| Kode | Arti |
|---|---|
| `001`, `002`, … | Nomor project (`projects/NNN-slug/`, PROJECT-INDEX) |
| `001-m1`, `001-m2`, … | **Repo dinamis:** satu model dinamis dari project statis bernomor sama (`projects/001-…/models/m1-<pola>/`) — D-022 |
| `ws` | Workspace: hal lintas project (README, CLAUDE.md, notes umum, template, konvensi, `handoff/README.md`, submodule) |

Nomor project sama di kedua repo (statis 001 ↔ dinamis 001), supaya riwayat konsisten lintas repo. Di repo dinamis, kode `001` dipakai untuk dokumen project dan bump submodule statis (`chore(001): bump static to <sha>`); kode `001-mN` untuk kerja di dalam satu model, mis. branch `feature-001-m1/create-login`, commit `feat(001-m1): add admin login`.

## 2. Branch

Format: **`<jenis>-<kode>/<deskripsi-kebab>`**

| Jenis | Untuk | Contoh |
|---|---|---|
| `feature` | Fitur baru | `feature-001/create-login` |
| `fix` | Perbaikan bug | `fix-001/wa-link-encoding` |
| `hotfix` | Perbaikan darurat di produksi (dari `main`) | `hotfix-001/csp-blocks-map` |
| `docs` | Dokumen saja | `docs-001/handoff-stack-agnostic` |
| `refactor` | Ubah struktur tanpa ubah perilaku | `refactor-002/split-catalog-module` |
| `test` | Tambah/perbaiki tes | `test-001/quote-store-edge-cases` |
| `chore` | Tooling, dependensi, konfigurasi | `chore-ws/update-gitignore` |
| `release` | Persiapan rilis | `release-001/v1.0.0` |

Aturan:
- Basis: `main` (selalu bisa di-build & tesnya hijau). Branch berumur pendek; satu branch = satu tujuan.
- Deskripsi: huruf kecil, kebab-case, Inggris, ≤ 5 kata.
- Gabung ke `main` lewat PR (lebih disukai) atau merge lokal — **keduanya setelah konfirmasi Bahri**. Tanpa force-push ke `main`.
- **Branch TIDAK dihapus** setelah digabung — lokal maupun remote; saat merge PR/MR jangan centang "delete branch" (D-023). Branch lama tetap ada sebagai jejak. Hapus hanya bila Bahri yang meminta, dan wajib konfirmasi ulang (nama branch + lokal/remote) sampai dijawab "ya"/"yes".
- Perubahan kecil dokumen status (`HANDOFF.md`, `TODO.md`, `CHANGELOG.md`) boleh ikut branch pekerjaannya; tidak perlu branch sendiri.

## 3. Pesan commit

Format **Conventional Commits** dengan kode lingkup sebagai *scope*: **`<type>(<kode>): <ringkasan>`**

| Branch | Type commit |
|---|---|
| `feature` | `feat` |
| `fix`, `hotfix` | `fix` |
| `docs` | `docs` |
| `refactor` | `refactor` |
| `test` | `test` |
| `chore` | `chore` / `build` / `ci` |
| (perf) | `perf` |

Contoh:
```
feat(001): add admin login with rate limiting
fix(001): encode quote message before building wa.me URL
docs(001): make dynamic-repo handoff stack-agnostic
chore(ws): add git conventions
```

Aturan:
- Ringkasan Inggris, kalimat perintah, huruf kecil di awal, ≤ 72 karakter, tanpa titik di akhir.
- Badan (opsional) menjelaskan **kenapa** + daftar perubahan; sebut ID terkait (`T-037`, `D-021`).
- Perubahan yang memecah kompatibilitas: `feat(001)!: …` + baris `BREAKING CHANGE: …`.
- Satu commit = satu perubahan logis; jangan campur dua project dalam satu commit (pisahkan per kode).

## 4. Tag rilis

Format **`<kode>-v<semver>`**, mis. `001-v1.0.0` (go-live statis), `001-v2.0.0` (go-live dinamis). Tag dibuat dan di-push hanya dengan konfirmasi Bahri.

## 5. Riwayat sebelum konvensi

Commit sebelum 2026-10-25 memakai `feat:`/`docs:` tanpa scope langsung di `main`; tidak diubah (tidak ada rewrite history).
