# CLAUDE.md — Workspace Company Profile (versi dinamis)

> Dibaca AI di awal setiap sesi. Baca habis sebelum melakukan apa pun.
> Dibuat dari paket handoff repo statis pada 2026-10-25. Perbarui saat kondisi berubah.

## 1. Ini repo apa?

Workspace milik Bahri untuk versi **dinamis** (backoffice + situs publik berbasis data) dari project-project company profile statis di repo `bahrimard/Company-Profile-Static-Website`.

- **Repo statis = git submodule** di `upstream/static/` (read-only, dikunci di satu commit). Clone pakai `git clone --recurse-submodules …`; bila folder kosong: `git submodule update --init`. Update statis hanya atas permintaan Bahri: `git submodule update --remote upstream/static` → commit `chore(NNN): bump static to <sha>`.
- **Per project:** `projects/NNN-slug/` mereferensikan project statis bernomor sama di `upstream/static/projects/NNN-slug/` (mis. `001-inti-niaga-baja`). Folder project berisi dokumen handoff + model; data, aset, kode situs, dan dokumen statis dibaca dari submodule.
- **Per model:** satu project statis bisa punya **beberapa model dinamis** (mis. monolit vs microservices) di `projects/NNN-slug/models/mN-<pola>/`. Tiap model berdiri sendiri (kode, Docker, dokumen kerja).
- Prinsip: *konten dikelola lewat admin, tampil di situs publik, arsitektur fleksibel.* **Stack tiap model belum dipilih**; jangan berasumsi Laravel atau framework lain.

| Project | Mulai dari | Status |
|---|---|---|
| `projects/001-inti-niaga-baja/` ↔ `upstream/static/projects/001-inti-niaga-baja/` | [`README.md`](projects/001-inti-niaga-baja/README.md) → [`docs/handoff/MASTER-PROMPT.md`](projects/001-inti-niaga-baja/docs/handoff/MASTER-PROMPT.md) | Bahan siap; belum ada model |

## 2. ATURAN KERAS

1. **DILARANG auto commit, push, merge, rebase, pull, buka PR, ubah remote.** Selalu minta konfirmasi eksplisit Bahri di chat. Persetujuan sekali tidak berlaku untuk aksi berikutnya. Pesan commit **tanpa** trailer `Co-Authored-By`.
1b. **DILARANG menghapus branch** — lokal maupun remote, termasuk opsi "delete branch after merge" saat merge PR/MR. Branch lama dibiarkan setelah di-merge. Hapus **hanya** bila Bahri sendiri yang meminta, dan **wajib konfirmasi ulang** (sebut nama branch + lokal/remote) lalu tunggu "ya"/"yes" sebelum dieksekusi.
2. **Branch & commit** ikut [`docs/GIT-CONVENTIONS.md`](docs/GIT-CONVENTIONS.md): kode `NNN` untuk bahan bersama project, `NNN-mN` untuk model (mis. branch `feature-001-m1/create-login`, commit `feat(001-m1): add admin login`), `ws` untuk workspace. Jangan kerja langsung di `main`.
3. **Jangan taruh secret** di file ter-commit. Pakai `.env` (di-ignore) + `.env.example`. Jangan tampilkan token/kredensial di chat.
4. **Jangan hapus/timpa file** tanpa melihat isinya dan tanpa konfirmasi untuk yang berisiko.
5. **Docker wajib untuk development lokal** (`docker compose up --build` di folder model menyalakan semua komponennya). Jangan install runtime bahasa (PHP, Node, Python, Go…) di host.
6. **Biaya nol:** hanya paket open source; tanpa plugin/layanan berbayar.
7. `upstream/static/` = **read-only**. Jangan edit, commit, atau checkout branch lain di dalamnya; perubahan statis dikerjakan di repo statis. Model yang memakai ulang kode statis menyalinnya ke folder modelnya.
8. **Jangan menulis kode model sebelum pola arsitektur & stack model itu (MASTER-PROMPT §5.1) dijawab Bahri.**

## 3. Cara kerja bersama

- Bahasa: **Bahasa Indonesia santai** (Bahri pakai "gw/lu"). Dokumen & UI: Indonesia; kode & nama file: Inggris.
- Bahri suka: "assess dulu jangan langsung eksekusi", "kasih rekomendasi terbaik", "atur aja" → nilai dulu, beri rekomendasi tegas + alasan, ambil default yang baik, jangan menumpuk pertanyaan.
- Kerja bertahap; tiap tahap selesai → laporan + berhenti menunggu lampu hijau.
- Dokumen kerja **per model** (`models/mN-*/`): `HANDOFF.md`, `TODO.md`, `DECISIONS.md`, `CHANGELOG.md`. Perubahan bahan bersama/workspace dicatat di dokumen project/root yang setara.

## 4. Jebakan di laptop Bahri (Windows 11)

- PowerShell 5.1 `Set-Content -Encoding UTF8` menambah **BOM** → merusak file JSON/konfigurasi (`package.json`, `composer.json`, dll.). Tulis file lewat tool Write/Edit.
- Jangan menulis karakter U+2028/U+2029 mentah lewat tool Write (merusak JS); bentuk dari `String.fromCharCode`.
- Docker Desktop harus berjalan (Rancher Desktop juga terpasang tapi mati). Container lain milik Bahri (mis. `kirana-deployment-*`) **jangan disentuh**.
- Menjalankan situs statis dari submodule: **selalu `docker compose -p <nama-unik>`** (mis. `inb-static-ref`), karena nama folder `001-inti-niaga-baja` sama dengan repo statis asli sehingga volume/container bisa tertukar. Nama compose project tiap model juga harus unik (mis. `name: inb-001-m1` di `docker-compose.yml`).
- Port tidak boleh bentrok antar-model maupun dengan repo statis (001 statis = 8001). Catat port tiap model di `projects/NNN-slug/README.md`.
