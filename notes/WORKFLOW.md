# WORKFLOW — Cara Kerja

> Berlaku untuk Bahri dan Claude. Status: draft v0.1 (2026-10-19), disesuaikan setelah project #1.

## 1. Aturan Git (WAJIB)

| Aksi | Boleh otomatis? |
|---|---|
| `git commit` | ❌ Tidak. Konfirmasi dulu. |
| `git push` | ❌ Tidak. Konfirmasi dulu. |
| `git merge` / `rebase` / `pull` / buka PR | ❌ Tidak. Konfirmasi dulu. |
| `git init` / tambah remote | ❌ Tidak. Konfirmasi dulu. |
| Hapus branch (lokal/remote, termasuk "delete branch after merge") | ❌ Tidak pernah, kecuali Bahri yang meminta → **konfirmasi ulang** (nama branch + lokal/remote) → tunggu "ya"/"yes" (D-023) |
| `git status` / `diff` / `log` (baca saja) | ✅ Boleh |

Cara minta konfirmasi: tampilkan ringkasan perubahan + usulan pesan commit, lalu tunggu "ya" dari Bahri. Persetujuan hanya berlaku untuk aksi yang disebut.

**Branch & pesan commit (D-021):** ikuti [git-conventions](2-organize/resources/git-conventions.md) — branch `<jenis>-<kode>/<deskripsi>` (mis. `feature-001/create-login`, `docs-ws/...`), commit `<type>(<kode>): <ringkasan>` (mis. `feat(001): add login`, `chore(ws): ...`). `<kode>` = nomor project atau `ws` untuk workspace. Satu commit tidak mencampur dua project. Membuat branch lokal boleh; commit/push/merge tetap butuh konfirmasi.
Status saat ini: repo sudah di-init (`main`), remote `origin` terpasang, sudah ada commit & push pertama. Push pakai token via env var sementara (`GIT_CONFIG_*`), tidak disimpan di config. Pesan commit: tanpa trailer `Co-Authored-By` (permintaan Bahri). PAT ada di `bahri/.env` (di luar repo); jangan ditaruh di remote URL atau ditampilkan.

## 2. Alur menerima prompt project baru

1. **Capture** — simpan prompt Bahri apa adanya di `notes/1-capture/prompts/NNN-slug.md` (template: `_TEMPLATE.md`).
2. **Organize** — buat brief dari `templates/project-brief.md` → `notes/2-organize/projects/NNN-slug.md`. Daftarkan di `PROJECT-INDEX.md` (nomor, port, status `PLANNED`).
3. **Klarifikasi** — kalau prompt ambigu pada hal yang memang keputusan Bahri, tanya; selain itu pilih default masuk akal & catat di brief.
4. **Bangun** — buat `projects/NNN-slug/` dengan file wajib (lihat `projects/README.md`).
5. **Verifikasi** — `docker compose up --build`, cek jalan; tulis hasil di README project. Untuk project statis seperti 001: `docker compose run --rm app npm test` dan `npm run build`.
6. **Catat** — update `TODO.md`, `HANDOFF.md`, `notes/CHANGELOG.md`, `PROJECT-INDEX.md` (status), `DECISIONS.md` bila ada keputusan.
7. **Distill & Express** — tambah pelajaran ke `3-distill/LEARNINGS.md`; rencana output ke `4-express/EXPRESS-PIPELINE.md`.
8. **Tanya Bahri** sebelum commit/push.

## 3. Penomoran & penamaan

- Project: `NNN-slug` (001, 002, …). Nomor tidak dipakai ulang.
- Todo: `T-NNN`. Keputusan: `D-NNN`. Pelajaran: `L-NNN`. Ide: `I-NNN`.
- Tanggal selalu `YYYY-MM-DD`.
- Nama file dokumen: `UPPER-CASE.md` untuk file "hidup" tunggal (TODO, HANDOFF, DECISIONS), `kebab-case.md` untuk catatan biasa.

## 4. Ritme sesi

- **Awal sesi:** baca `HANDOFF.md` → `TODO.md`.
- **Akhir sesi:** timpa "Posisi Terkini" di `HANDOFF.md`, tambah entri Riwayat Sesi, update `TODO.md` & `CHANGELOG.md`.

## 5. Definition of Done sebuah project

- [ ] Jalan dengan satu perintah `docker compose up --build`
- [ ] `README.md` project jelas (cara jalan, port, struktur)
- [ ] `.env.example` ada, tidak ada secret ter-commit
- [ ] Terdaftar & berstatus `DONE` di `PROJECT-INDEX.md`
- [ ] Pelajaran tercatat (Distill) dan rencana output ada (Express)
- [ ] `TODO.md`, `HANDOFF.md`, `CHANGELOG.md` mutakhir
